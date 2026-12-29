function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Server Room Power Source Monitor & Distribution Diagram')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0');
}

const SPREADSHEET_ID = '1SH6sjaV37043eavIpqUJeTnWuivkwseaBJE7hpl85NE';
const DC_SERVER_GID = 819116264;
const DC_SERVER_HEADERS = [
  'ZONE',
  'RACK',
  'Equipment / Load',
  'PPS Breaker',
  'ECB Rating',
  'Line',
  'Active'
];

const DEFAULT_DC_SERVER_ROWS = [
  ['ZONE 1', 'RACK-A', 'HIKVISION', 'PPS1-13 / PPS2-13', 'ECB: 2x20AT, 2P', 'LINE-1', true],
  ['ZONE 1', 'RACK-B', 'RUIJIE / CAS', 'PPS1-13 / PPS2-13', 'ECB: 2x20AT, 2P', 'LINE-1', true],
  ['ZONE 1', 'RACK-C', 'NETFLIX', 'PPS1-14 / PPS2-14', 'ECB: 2x20AT, 2P', 'LINE-1', true],
  ['ZONE 1', 'RACK-D', 'GOOGLE', 'PPS1-14 / PPS2-14', 'ECB: 2x20AT, 2P', 'LINE-1', true],
  ['ZONE 1', 'RACK-E', 'CACHE SW', 'PPS1-15 / PPS2-15', 'ECB: 2x20AT, 2P', 'LINE-2', true],
  ['ZONE 1', 'RACK-F', 'FB NEW', 'PPS1-15 / PPS2-15', 'ECB: 2x20AT, 2P', 'LINE-2', true],
  ['ZONE 1', 'RACK-G', 'FB OLD', 'PPS1-16 / PPS2-16', 'ECB: 2x20AT, 2P', 'LINE-2', true],
  ['ZONE 1', 'RACK-H', 'BDCOM, SERVER, CPU', 'PPS1-16 / PPS2-16', 'ECB: 2x20AT, 2P', 'LINE-2', true],
  ['ZONE 1', 'RACK-I', 'IPTV EMR / BOM', 'PPS1-17 / PPS2-17', 'ECB: 2x20AT, 2P', 'LINE-3', true],
  ['ZONE 1', 'RACK-J', 'DC RACK (UNLABELED)', 'PPS1-17 / PPS2-17', 'ECB: 2x20AT, 2P', 'LINE-3', true],
  ['ZONE 1', 'RACK-K', 'ODFs', 'PPS1-18 / PPS2-18', 'ECB: 2x20AT, 2P', 'LINE-3', true],
  ['ZONE 1', 'RACK-L', 'OLT SW', 'PPS1-18', 'ECB: 2x20AT, 2P', 'LINE-3', true],
  ['ZONE 1', 'RACK-M', 'DC RACK (UNLABELED)', 'PPS4-1 / PPS3-1', 'ECB: 2x63AT, 3P', 'PPS4-1 / PPS3-1', true],
  ['ZONE 1', 'RACK-N', 'DC RACK (UNLABELED)', 'PPS4-1 / PPS3-1', 'ECB: 2x63AT, 3P', 'PPS4-1 / PPS3-1', true],

  ['ZONE 2', 'RACK-A', 'ACCSYS', 'PPS1-7 / PPS2-7', 'ECB: 2x20AT, 2P', 'LINE-1', true],
  ['ZONE 2', 'RACK-B', 'HCI SERVER', 'PPS1-7 / PPS2-7', 'ECB: 2x20AT, 2P', 'LINE-1', true],
  ['ZONE 2', 'RACK-C', 'DC RACK (UNLABELED)', 'PPS1-8 / PPS2-8', 'ECB: 2x20AT, 2P', 'LINE-1', true],
  ['ZONE 2', 'RACK-D', 'DHCP SW, DHCP SERVER', 'PPS1-8 / PPS2-8', 'ECB: 2x20AT, 2P', 'LINE-1', true],
  ['ZONE 2', 'RACK-E', 'NAT SW/SERVER', 'PPS1-9 / PPS2-9', 'ECB: 2x20AT, 2P', 'LINE-2', true],
  ['ZONE 2', 'RACK-F', 'DC RACK (OVERLAPPED)', 'PPS1-9 / PPS2-9', 'ECB: 2x20AT, 2P', 'LINE-2', true],
  ['ZONE 2', 'RACK-G', 'M14', 'PPS1-10 / PPS2-10', 'ECB: 2x20AT, 2P', 'LINE-2', true],
  ['ZONE 2', 'RACK-H', 'CORE S12700', 'PPS1-10 / PPS2-10', 'ECB: 2x20AT, 2P', 'LINE-2', true],
  ['ZONE 2', 'RACK-I', 'M14 / MPLS', 'PPS1-11 / PPS2-11', 'ECB: 2x20AT, 2P', 'LINE-3', true],
  ['ZONE 2', 'RACK-J', 'DC RACK (OVERLAPPED)', 'PPS1-11 / PPS2-11', 'ECB: 2x20AT, 2P', 'LINE-3', true],
  ['ZONE 2', 'RACK-K', 'OPTICAL-RF CONVERTER', 'PPS1-12', '2x20AT, 2P', 'LINE-3', true],
  ['ZONE 2', 'RACK-L', 'LAPTOP / SWITCHES', 'PPS1-2 / PPS2-2', '2x20AT, 2P', 'LINE-1', true],
  ['ZONE 2', 'RACK-M', 'ENCODER / DECODER', 'PPS1-3 / PPS2-3', '2x20AT, 2P', 'LINE-2', true],
  ['ZONE 2', 'RACK-N', 'ENCODER / DECODER', 'PPS1-3 / PPS2-3', '2x20AT, 2P', 'LINE-2', true],
  ['ZONE 2', 'RACK-O', 'ENCODER / DECODER', 'PPS1-4 / PPS2-4', '2x20AT, 2P', 'LINE-2', true],
  ['ZONE 2', 'RACK-P', 'RECEIVER', 'PPS1-4 / PPS2-4', '2x20AT, 2P', 'LINE-2', true],
  ['ZONE 2', 'RACK-Q', 'RECEIVER', 'PPS1-5 / PPS2-18', 'ECB: 2x20AT, 2P', 'LINE-2', true],
  ['ZONE 2', 'RACK-R', 'RECEIVER', 'PPS1-5 / PPS2-12', 'ECB: 2x20AT, 2P', 'LINE-3', true],

  ['ZONE 5', 'ZONE-5 FEED A', 'NOKIA PLDT', 'PPS2-5 / PPS1-6', '2x20AT, 2P', 'LINE-3', true],
  ['ZONE 5', 'ZONE-5 FEED B', 'TRANSMITTER EDFA-AGC, IPQAM, VIAVI', 'PPS2-6', '2x20AT, 2P', 'LINE-3', true],
  ['ZONE 6', 'ZONE-6 FEED A', 'DC RACK (UNLABELED)', 'PPS1-1', '2x20AT, 2P', 'LINE-1', true],
  ['ZONE 6', 'ZONE-6 FEED B', 'DC RACK (UNLABELED)', 'PPS2-1', '2x20AT, 2P', 'LINE-1', true]
];

function getDcServerSheet_(ss) {
  const sheets = ss.getSheets();
  const byGid = sheets.find(s => s.getSheetId() === DC_SERVER_GID);
  if (byGid) return byGid;
  return ss.getSheetByName('DC Server') || sheets[0];
}

function parseDcBool_(val) {
  if (val === true || val === false) return val;
  if (val === '' || val === null || val === undefined) return true;
  const v = String(val).trim().toLowerCase();
  return v === 'true' || v === '1' || v === 'yes' || v === 'active' || v === 'on';
}

function getDcServerData() {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = getDcServerSheet_(ss);
    const lastRow = sheet.getLastRow();

    if (lastRow <= 1) {
      sheet.clearContents();
      sheet.getRange(1, 1, 1, DC_SERVER_HEADERS.length).setValues([DC_SERVER_HEADERS]);
      sheet.getRange(2, 1, DEFAULT_DC_SERVER_ROWS.length, DC_SERVER_HEADERS.length).setValues(DEFAULT_DC_SERVER_ROWS);
      return DEFAULT_DC_SERVER_ROWS.map((r, idx) => ({
        id: idx + 1,
        zone: r[0],
        rack: r[1],
        equipment: r[2],
        pps: r[3],
        ecb: r[4],
        line: r[5],
        active: r[6]
      }));
    }

    const data = sheet.getRange(1, 1, lastRow, DC_SERVER_HEADERS.length).getValues();
    const list = [];

    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const zone = String(row[0] || '').trim();
      const rack = String(row[1] || '').trim();
      const equipment = String(row[2] || '').trim();
      const pps = String(row[3] || '').trim();
      const ecb = String(row[4] || '').trim();
      const line = String(row[5] || '').trim();

      if (!zone && !rack && !equipment) continue;

      list.push({
        id: i,
        zone: zone || 'ZONE 1',
        rack: rack || 'RACK',
        equipment: equipment || 'DC RACK',
        pps: pps || 'PPS1',
        ecb: ecb || 'ECB: 2x20AT, 2P',
        line: line || 'LINE-1',
        active: parseDcBool_(row[6])
      });
    }

    return list;
  } catch (e) {
    Logger.log('Error reading DC Server sheet: ' + e.toString());
    return [];
  }
}

function updateDcServerData(dcList) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = getDcServerSheet_(ss);
    const rows = (dcList || []).map(item => [
      String(item.zone || '').trim(),
      String(item.rack || '').trim(),
      String(item.equipment || '').trim(),
      String(item.pps || '').trim(),
      String(item.ecb || '').trim(),
      String(item.line || '').trim(),
      Boolean(item.active)
    ]);

    sheet.clearContents();
    sheet.getRange(1, 1, 1, DC_SERVER_HEADERS.length).setValues([DC_SERVER_HEADERS]);
    if (rows.length > 0) {
      sheet.getRange(2, 1, rows.length, DC_SERVER_HEADERS.length).setValues(rows);
    }

    return {
      success: true,
      message: 'DC Server Data Updated'
    };
  } catch (e) {
    Logger.log('Error updating DC Server sheet: ' + e.toString());
    return { success: false, message: 'Failed to update DC Server sheet: ' + e.toString() };
  }
}

function getSheetData() {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheets()[0];
    const data = sheet.getDataRange().getValues();
    
    if (data.length < 2) return [];
    
    const headers = data[0].map(h => String(h).trim().toLowerCase());
    
    let nameIdx = headers.findIndex(h => h.includes('equipment') || h.includes('name'));
    let ups1Idx = headers.findIndex(h => h.includes('ups 1') || h === 'ups1');
    let ups2Idx = headers.findIndex(h => h.includes('ups 2') || h === 'ups2');
    let dcAIdx = headers.findIndex(h => h.includes('subrack a') || h.includes('dc subrack a') || h === 'dcsubracka');
    let dcBIdx = headers.findIndex(h => h.includes('subrack b') || h.includes('dc subrack b') || h === 'dcsubrackb');
    let statusIdx = headers.findIndex(h => h.includes('status'));

    if (nameIdx === -1) nameIdx = 0;

    const parseBool = (val) => {
      if (val === true || val === false) return val;
      if (!val) return false;
      const v = String(val).trim().toLowerCase();
      return v === 'true' || v === '1' || v === 'yes' || v === 'x';
    };

    const equipmentList = [];
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const name = row[nameIdx];
      if (!name || String(name).trim() === '') continue;

      const statusStr = statusIdx !== -1 ? String(row[statusIdx]).trim() : '';
      
      let ups1 = ups1Idx !== -1 ? parseBool(row[ups1Idx]) : false;
      let ups2 = ups2Idx !== -1 ? parseBool(row[ups2Idx]) : false;
      let dcSubrackA = dcAIdx !== -1 ? parseBool(row[dcAIdx]) : false;
      let dcSubrackB = dcBIdx !== -1 ? parseBool(row[dcBIdx]) : false;

      if (!ups1 && !ups2 && !dcSubrackA && !dcSubrackB) {
        if (statusStr === 'AC Dual') { ups1 = true; ups2 = true; }
        else if (statusStr === 'DC Dual') { dcSubrackA = true; dcSubrackB = true; }
        else if (statusStr === 'DUAL' || statusStr === 'DUAL AC/DC') { ups2 = true; dcSubrackA = true; }
        else if (statusStr === 'AC Only') { ups2 = true; }
        else if (statusStr === 'DC Only') { dcSubrackA = true; }
      }

      equipmentList.push({
        id: i,
        name: String(name).trim(),
        ups1: ups1,
        ups2: ups2,
        dcSubrackA: dcSubrackA,
        dcSubrackB: dcSubrackB
      });
    }
    
    return equipmentList;
  } catch (e) {
    Logger.log('Error reading Google Sheet: ' + e.toString());
    return [];
  }
}

function updateSheetData(updatedList, deletedNames = []) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheets()[0];
    let dataRange = sheet.getDataRange();
    let data = dataRange.getValues();

    if (data.length < 1) {
      return { success: false, message: 'No header row found in sheet.' };
    }

    const headers = data[0].map(h => String(h).trim().toLowerCase());
    let nameIdx = headers.findIndex(h => h.includes('equipment') || h.includes('name'));
    let ups1Idx = headers.findIndex(h => h.includes('ups 1') || h === 'ups1');
    let ups2Idx = headers.findIndex(h => h.includes('ups 2') || h === 'ups2');
    let dcAIdx = headers.findIndex(h => h.includes('subrack a') || h.includes('dc subrack a') || h === 'dcsubracka');
    let dcBIdx = headers.findIndex(h => h.includes('subrack b') || h.includes('dc subrack b') || h === 'dcsubrackb');
    let statusIdx = headers.findIndex(h => h.includes('status'));

    if (nameIdx === -1) nameIdx = 0;

    if (deletedNames && deletedNames.length > 0) {
      const deleteSet = new Set(deletedNames.map(n => String(n).trim().toLowerCase()));
      let deleteSheet = ss.getSheetByName('delete');
      if (!deleteSheet) {
        deleteSheet = ss.insertSheet('delete');
        deleteSheet.appendRow(data[0].concat(['Deleted Date/Time']));
      }

      const nowStr = new Date().toLocaleString();
      for (let i = data.length - 1; i >= 1; i--) {
        const rowName = String(data[i][nameIdx]).trim().toLowerCase();
        if (deleteSet.has(rowName)) {
          deleteSheet.appendRow([...data[i], nowStr]);
          sheet.deleteRow(i + 1);
        }
      }

      dataRange = sheet.getDataRange();
      data = dataRange.getValues();
    }

    const computeStatus = (item) => {
      const acCount = (item.ups1 ? 1 : 0) + (item.ups2 ? 1 : 0);
      const dcCount = (item.dcSubrackA ? 1 : 0) + (item.dcSubrackB ? 1 : 0);
      if (acCount === 0 && dcCount === 0) return 'System Down';
      if (dcCount === 2 && acCount === 0) return 'DC Dual';
      if (acCount === 2 && dcCount === 0) return 'AC Dual';
      if (acCount >= 1 && dcCount >= 1) return 'DUAL AC/DC';
      if (dcCount === 1 && acCount === 0) return 'DC Only';
      if (acCount === 1 && dcCount === 0) return 'AC Only';
      return 'System Down';
    };

    const appMap = {};
    const matchedNames = new Set();
    updatedList.forEach(item => {
      appMap[String(item.name).trim().toLowerCase()] = item;
    });

    for (let i = 1; i < data.length; i++) {
      const rowName = String(data[i][nameIdx]).trim().toLowerCase();
      if (appMap[rowName]) {
        const item = appMap[rowName];
        if (ups1Idx !== -1) data[i][ups1Idx] = item.ups1;
        if (ups2Idx !== -1) data[i][ups2Idx] = item.ups2;
        if (dcAIdx !== -1) data[i][dcAIdx] = item.dcSubrackA;
        if (dcBIdx !== -1) data[i][dcBIdx] = item.dcSubrackB;
        if (statusIdx !== -1) data[i][statusIdx] = computeStatus(item);
        matchedNames.add(rowName);
      }
    }

    if (data.length > 1) {
      dataRange.setValues(data);
    }

    const colCount = data[0].length;
    updatedList.forEach(item => {
      const key = String(item.name).trim().toLowerCase();
      if (!matchedNames.has(key)) {
        const newRow = new Array(colCount).fill('');
        newRow[nameIdx] = String(item.name).trim();
        if (ups1Idx !== -1) newRow[ups1Idx] = item.ups1;
        if (ups2Idx !== -1) newRow[ups2Idx] = item.ups2;
        if (dcAIdx !== -1) newRow[dcAIdx] = item.dcSubrackA;
        if (dcBIdx !== -1) newRow[dcBIdx] = item.dcSubrackB;
        if (statusIdx !== -1) newRow[statusIdx] = computeStatus(item);
        sheet.appendRow(newRow);
      }
    });

    return {
      success: true,
      message: 'Data Updated'
    };
  } catch (e) {
    Logger.log('Error updating Google Sheet: ' + e.toString());
    return { success: false, message: 'Failed to update sheet: ' + e.toString() };
  }
}

/**
 * Handles toolbar button actions ('Add Equipment', 'Sync Sheets', 'Update')
 * and coordinates DC Server & Equipment sheet synchronization.
 */
function onActionButtonClick(actionName, payload) {
  try {
    const action = String(actionName || '').trim();
    const info = payload && typeof payload === 'object' ? payload : {};

    if (action === 'Add Equipment') {
      return {
        success: true,
        action: 'Add Equipment',
        message: 'Add Equipment modal ready',
        equipmentCount: Number(info.equipmentCount || 0)
      };
    }

    if (action === 'Sync Sheets') {
      const equipment = getSheetData();
      const dcServer = getDcServerData();
      return {
        success: true,
        action: 'Sync Sheets',
        message: 'Synced Equipment & DC Server sheets',
        equipmentCount: equipment.length,
        dcServerCount: dcServer.length
      };
    }

    if (action === 'Update') {
      const eqResult = updateSheetData(info.equipmentList || [], info.deletedNames || []);
      const dcResult = updateDcServerData(info.dcServerList || []);
      const ok = Boolean(eqResult && eqResult.success) && Boolean(dcResult && dcResult.success);
      return {
        success: ok,
        action: 'Update',
        message: ok ? 'Data Updated' : ((eqResult && eqResult.message) || (dcResult && dcResult.message) || 'Update failed'),
        equipmentUpdated: Boolean(eqResult && eqResult.success),
        dcServerUpdated: Boolean(dcResult && dcResult.success)
      };
    }

    return {
      success: true,
      action: action || 'Action',
      message: 'Action processed'
    };
  } catch (e) {
    Logger.log('Error in onActionButtonClick: ' + e.toString());
    return {
      success: false,
      action: String(actionName || ''),
      message: 'Action error: ' + e.toString()
    };
  }
}
