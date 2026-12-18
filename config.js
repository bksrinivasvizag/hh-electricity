// Settings for the Harmony House Electricity app. See SETUP.md.
window.CONFIG = {
  // Application (client) ID from the Microsoft app registration. This is the same registration as the
  // Hormony House Ledger; the Electricity app's address is added to it as a second redirect URI (SETUP.md).
  CLIENT_ID: '1f7292cb-c413-48e3-b150-31ebd576ad28',

  // Where the electricity workbook is inside your OneDrive, with folders separated by /.
  FILE_PATH: 'Electrical/Harmony House/Electricity.xlsx',

  // A folder next to the workbook that gets one backup copy on each day you make changes.
  // Set to '' to turn daily backups off.
  BACKUP_FOLDER: 'Backups',

  // Microsoft endpoints for personal accounts (Microsoft 365 Family). Leave as they are.
  AUTHORITY: 'https://login.microsoftonline.com/consumers/oauth2/v2.0',
  GRAPH: 'https://graph.microsoft.com/v1.0',
};
