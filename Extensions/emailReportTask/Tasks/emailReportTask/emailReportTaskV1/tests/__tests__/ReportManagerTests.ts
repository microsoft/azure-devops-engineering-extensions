import { ReleaseReport } from "../../model/ReleaseReport";
import { IReportProvider } from "../../providers/IReportProvider";
import { ReportManager } from "../../ReportManager";
import { MissingDataError } from "../../exceptions/MissingDataError";

describe("ReportManager Tests", () => {

  test("ReportManager throws error when datamissing from report", async () => {
    const report = new ReleaseReport();
    report.$dataMissing = true;
    const reportProvider: IReportProvider = {
      createReportAsync: async () => report
    };
    let reportManager = new ReportManager(reportProvider, null, null); 
    await expect(reportManager.sendReportAsync(null)).rejects.toThrow(MissingDataError);
  });
});
