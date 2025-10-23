import { AlertsSection } from "@/components/modules/Dashboard/AlertSection";
import Chart from "@/components/modules/Dashboard/Chart";
import { EmployeeManagement } from "@/components/modules/Dashboard/EmployeeStat";

const page = () => {
    return (
        <div className="space-y-10">
            <EmployeeManagement/>
            <Chart/>
            <AlertsSection/>
        </div>
    );
};

export default page;