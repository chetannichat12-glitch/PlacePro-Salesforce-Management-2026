public with sharing class PlaceProDashboardController {

    public class DashboardStats {
        @AuraEnabled public Integer totalStudents { get; set; }
        @AuraEnabled public Integer totalJobOpenings { get; set; }
        @AuraEnabled public Integer totalApplications { get; set; }
        @AuraEnabled public Integer totalPlacements { get; set; }
    }

    public class StudentInfo {
        @AuraEnabled public String studentName { get; set; }
        @AuraEnabled public String email { get; set; }
        @AuraEnabled public String department { get; set; }
        @AuraEnabled public String graduationYear { get; set; }
    }

    // Dashboard KPI Statistics
    @AuraEnabled(cacheable=true)
    public static DashboardStats getDashboardStats() {

        DashboardStats stats = new DashboardStats();

        stats.totalStudents = [SELECT COUNT() FROM Student__c];

        stats.totalJobOpenings = [SELECT COUNT() FROM Job_Opening__c];

        stats.totalApplications = [SELECT COUNT() FROM Application__c];

        stats.totalPlacements = [SELECT COUNT() FROM Placement_Record__c];

        return stats;
    }

    // Latest 5 Student Registrations
    @AuraEnabled(cacheable=true)
    public static List<StudentInfo> getRecentStudents() {

        List<StudentInfo> studentList = new List<StudentInfo>();

        List<Student__c> records = [
            SELECT Student_Name__c,
                   EMAIL__c,
                   DEPARTMENT__c,
                   GRADUATION_YEAR__c,
                   CreatedDate
            FROM Student__c
            ORDER BY CreatedDate DESC
            LIMIT 5
        ];

        for (Student__c record : records) {

            StudentInfo student = new StudentInfo();

            student.studentName = record.Student_Name__c;
            student.email = record.EMAIL__c;
            student.department = record.DEPARTMENT__c;

            student.graduationYear =
                record.GRADUATION_YEAR__c == null
                ? ''
                : String.valueOf(record.GRADUATION_YEAR__c);

            studentList.add(student);
        }

        return studentList;
    }
    @AuraEnabled(cacheable=true)
public static List<Student__c> getAllStudents() {
    return [
        SELECT Id,
               Student_Name__c,
               EMAIL__c,
               DEPARTMENT__c,
               GRADUATION_YEAR__c
        FROM Student__c
        ORDER BY CreatedDate DESC
        LIMIT 200
    ];
    }
    @AuraEnabled(cacheable=true)
public static List<Job_Opening__c> getAllJobOpenings() {
    return [
    SELECT Id,
           Name,
           Job_Title__c,
           Company__c,
           Job_Location__c,
           Job_Discription__c,
           Experience__c,
           Minimum_CGPA__c,
           Required_Skills__c,
           Currency__c,
           Job_Stetus__c,
           Last_Date_to_Apply__c,
           Expected_Joining_date__c,
           CreatedDate
    FROM Job_Opening__c
    ORDER BY CreatedDate DESC
    LIMIT 200
];
    }
}