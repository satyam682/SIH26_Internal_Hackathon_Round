// Binary sample generator for H.264 / DHAV surveillance test files
import fs from 'fs';
import path from 'path';

const samplesDir = path.resolve('public/samples');
if (!fs.existsSync(samplesDir)) {
  fs.mkdirSync(samplesDir, { recursive: true });
}

// 1. Hikvision sample with HIKFS header and H.264 NALU bytes
const hikBuffer = Buffer.alloc(1024 * 32);
hikBuffer.write('HIKFS', 0, 'ascii');
// Insert SPS (00 00 00 01 67)
hikBuffer.writeUInt8(0x00, 32);
hikBuffer.writeUInt8(0x00, 33);
hikBuffer.writeUInt8(0x00, 34);
hikBuffer.writeUInt8(0x01, 35);
hikBuffer.writeUInt8(0x67, 36);
// Insert PPS (00 00 00 01 68)
hikBuffer.writeUInt8(0x00, 64);
hikBuffer.writeUInt8(0x00, 65);
hikBuffer.writeUInt8(0x00, 66);
hikBuffer.writeUInt8(0x01, 67);
hikBuffer.writeUInt8(0x68, 68);
// Insert IDR Keyframe (00 00 00 01 65)
hikBuffer.writeUInt8(0x00, 128);
hikBuffer.writeUInt8(0x00, 129);
hikBuffer.writeUInt8(0x00, 130);
hikBuffer.writeUInt8(0x01, 131);
hikBuffer.writeUInt8(0x65, 132);

fs.writeFileSync(path.join(samplesDir, 'hikvision_cam1.h264'), hikBuffer);

// 2. Dahua / CP Plus sample with DHAV header
const dahuaBuffer = Buffer.alloc(1024 * 32);
dahuaBuffer.write('DHAV', 0, 'ascii');
dahuaBuffer.write('DHFS4.1', 16, 'ascii');
fs.writeFileSync(path.join(samplesDir, 'dahua_cam2.dav'), dahuaBuffer);
fs.writeFileSync(path.join(samplesDir, 'cpplus_cam3.dav'), dahuaBuffer);

console.log('Sample surveillance binary files created in public/samples!');
