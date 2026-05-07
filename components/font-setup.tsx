import React from 'react';

export function FontSetup() {
  return (
    <style dangerouslySetInnerHTML={{
      __html: `
        @font-face {
          font-family: 'Gilroy';
          src: local('Gilroy Regular'), local('Gilroy-Regular'),
               url('https://cdn.rawgit.com/mfd/09b70eb47474836f25a21660282ce0fd/raw/e06a670afcb2b861ed2ac4a1ef752d062ef6b46b/Gilroy-Regular.ttf') format('truetype');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Gilroy';
          src: local('Gilroy Medium'), local('Gilroy-Medium'),
               url('https://cdn.rawgit.com/mfd/09b70eb47474836f25a21660282ce0fd/raw/e06a670afcb2b861ed2ac4a1ef752d062ef6b46b/Gilroy-Medium.ttf') format('truetype');
          font-weight: 500;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Gilroy';
          src: local('Gilroy SemiBold'), local('Gilroy-SemiBold'),
               url('https://cdn.rawgit.com/mfd/09b70eb47474836f25a21660282ce0fd/raw/e06a670afcb2b861ed2ac4a1ef752d062ef6b46b/Gilroy-SemiBold.ttf') format('truetype');
          font-weight: 600;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Gilroy';
          src: local('Gilroy Bold'), local('Gilroy-Bold'),
               url('https://cdn.rawgit.com/mfd/09b70eb47474836f25a21660282ce0fd/raw/e06a670afcb2b861ed2ac4a1ef752d062ef6b46b/Gilroy-Bold.ttf') format('truetype');
          font-weight: 700;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Gilroy';
          src: local('Gilroy Heavy'), local('Gilroy-Heavy'), local('Gilroy Black'), local('Gilroy-Black'),
               url('https://cdn.rawgit.com/mfd/09b70eb47474836f25a21660282ce0fd/raw/e06a670afcb2b861ed2ac4a1ef752d062ef6b46b/Gilroy-Heavy.ttf') format('truetype');
          font-weight: 800;
          font-style: normal;
          font-display: swap;
        }
      `
    }} />
  );
}
