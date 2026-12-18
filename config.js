// Settings for the Harmony House Electricity app. See SETUP.md.
window.CONFIG = {
  // Application (client) ID of the "HH Electricity" app registration (personal Microsoft accounts,
  // single-page redirect URI https://bksrinivasvizag.github.io/hh-electricity/). See SETUP.md.
  CLIENT_ID: 'c9ec03ee-52c0-49b9-b545-b293225f9072',

  // Where the electricity workbook is inside your OneDrive, with folders separated by /.
  FILE_PATH: 'Electrical/Harmony House/Electricity.xlsx',

  // A folder next to the workbook that gets one backup copy on each day you make changes.
  // Set to '' to turn daily backups off.
  BACKUP_FOLDER: 'Backups',

  // Microsoft endpoints for personal accounts (Microsoft 365 Family). Leave as they are.
  AUTHORITY: 'https://login.microsoftonline.com/consumers/oauth2/v2.0',
  GRAPH: 'https://graph.microsoft.com/v1.0',
};
