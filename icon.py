from pathlib import Path
import struct
import pefile
root=Path('fix')
ico=(root/'src/installer/tavi.ico').read_bytes()
images={}
for i in range(struct.unpack_from('<H',ico,4)[0]):
    row=ico[6+16*i:22+16*i]
    size, offset=struct.unpack_from('<II',row,8)
    images[row[0] or 256]=(row[:12],ico[offset:offset+size])
path=root/'app/Gecko/TaviEngine.exe'
pe=pefile.PE(str(path))
icons,groups=[next(e for e in pe.DIRECTORY_ENTRY_RESOURCE.entries if e.id==i) for i in [3,14]]
entries=[]
for number,width in enumerate([16,32,48,256],1):
    entry=next(e for e in icons.directory.entries if e.id==number).directory.entries[0].data.struct
    header,payload=images[width]
    assert len(payload)<=entry.Size
    pe.set_bytes_at_rva(entry.OffsetToData,payload)
    entry.Size=len(payload)
    entries.append(header+struct.pack('<H',number))
for group in groups.directory.entries:
    for language in group.directory.entries:
        entry=language.data.struct
        count=min(4,(entry.Size-6)//14)
        payload=struct.pack('<HHH',0,1,count)+b''.join(entries[:count])
        pe.set_bytes_at_rva(entry.OffsetToData,payload)
        entry.Size=len(payload)
cert=pe.OPTIONAL_HEADER.DATA_DIRECTORY[4]
cert_offset,cert_size=cert.VirtualAddress,cert.Size
cert.VirtualAddress=cert.Size=0
pe.OPTIONAL_HEADER.CheckSum=0
data=pe.write()
if cert_offset and cert_offset+cert_size==len(data):
    data=data[:cert_offset]
path.write_bytes(data)
check=pefile.PE(str(path))
for group in next(e for e in check.DIRECTORY_ENTRY_RESOURCE.entries if e.id==14).directory.entries:
    for lang in group.directory.entries:
        entry=lang.data.struct
        content=check.get_data(entry.OffsetToData,entry.Size)
        count=struct.unpack_from('<H',content,4)[0]
        assert content[6:]==b''.join(entries[:count])
for directory in [root/'app/Gecko/chrome/icons/default',root/'app/Gecko/browser/chrome/icons/default']:
    directory.mkdir(parents=True,exist_ok=True)
    for name in ['default.ico','tavi-window.ico']:
        (directory/name).write_bytes(ico)
