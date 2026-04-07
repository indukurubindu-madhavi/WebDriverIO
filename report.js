import report from 'multiple-cucumber-html-reporter';
 
report.generate({
  jsonDir: './reports/json',
  reportPath: './reports/html',
  openReportInBrowser: false,
  metadata: {
    browser: { name: 'chrome', version: 'latest' },
    device: 'Local machine',
    platform: { name: 'Windows', version: '10' }
  }
});