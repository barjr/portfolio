import { ImageResponse } from 'next/og';

export const alt = 'Brian Rolbiecki, full-stack software engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 96,
          background: 'black',
          color: 'white',
        }}
      >
        <div style={{ fontSize: 136, lineHeight: 1, letterSpacing: -4 }}>Brian Rolbiecki</div>
        <div style={{ marginTop: 40, fontSize: 48, color: '#d4d4d8' }}>
          Full-stack software engineer
        </div>
      </div>
    ),
    size,
  );
}
