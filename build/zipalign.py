#!/usr/bin/env python3
"""Pure-Python replacement for `zipalign -p 4` (only 4-byte alignment of
STORED entries is needed; Android 11+ specifically requires resources.arsc to
be stored and 4-byte aligned, and Play recommends all uncompressed entries be
aligned). Usage: zipalign.py in.apk out.apk
"""
import struct
import sys
import zipfile


def align(src, dst):
    zin = zipfile.ZipFile(src, 'r')
    zout = zipfile.ZipFile(dst, 'w')
    for info in zin.infolist():
        data = zin.read(info.filename)
        zi = zipfile.ZipInfo(info.filename, date_time=info.date_time)
        zi.external_attr = info.external_attr
        zi.internal_attr = info.internal_attr
        zi.create_system = info.create_system
        zi.compress_type = info.compress_type
        if info.compress_type == zipfile.ZIP_STORED:
            pos = zout.fp.tell()
            name_len = len(info.filename.encode('utf-8'))
            base = pos + 30 + name_len
            pad = (-base) % 4
            if pad:
                # extra field must be at least 4 bytes; bump by 4 and keep mod 4
                total = pad + 4
                zi.extra = struct.pack('<HH', 0xD935, total - 4) + b'\x00' * (total - 4)
            else:
                zi.extra = b''
        zout.writestr(zi, data)
    zout.close()
    zin.close()


if __name__ == '__main__':
    align(sys.argv[1], sys.argv[2])
    print('aligned', sys.argv[2])
