<?php

namespace App\Http\Controllers\Complaint;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ComplaintInfoController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        /* $complaint = DB::connection('k_rera')
            ->select("
            select ROW_NUMBER() over(order by ARC.AlreadyRegisteredComplaintsId desc) AS Row, count(1) OVER() as TotalCount,
                                ARC.AlreadyRegisteredComplaintsId as AlreadyRegisteredComplaintsId, ARC.Complainant as Complainant,
                                ARC.ComplaintNo as ComplaintNo,ARC.ProjRegNo as ProjRegNo,
                                case when isnull(ARC.ProjectId,'')='' then ISNULL(ARC.ProjectName,'') else p.name end as ProjectName, ARC.Respondent as
                                Respondent, ISNULL(ARC.OrderTypeId,0) as OrderTypeId, ARC.OrderIsValue as OrderIsValue,isnull(ComplaintYear,0)ComplaintYear
                                ,isnull(ARC.DocName,'') DocumentName,c.ComplaintType,c.ComplaintTypeId,ot.OrderTypeValue
                                ,isnull(isDisposed,0) Disposed,DateofFiling,isnull(Bench,0)BanchValueId,ReliefSought,Orderspassed,RemarksStatus,EpDetails
                                ,AvailableReliefSought,AvailableReliefSoughtId,isnull(projectId,'0')projectId,isnull(AlreadyRegisteredProject,'No')AlreadyRegisteredProject
                                ,RS_Latest.rlf_id, RS_Latest.Relief_Sought
                from AlreadyRegisteredComplaints ARC with(nolock)
                left join ComplaintTypeTable c on ARC.ComplaintTypeId=c.ComplaintTypeId
                LEFT join OrderTypeTable ot on arc.OrderTypeId=ot.OrderTypeId
                left join tbl_Project p on ARC.ProjectId=p.ID
                outer apply (
                    select top 1 CR.rlf_id, RS.Relief_Sought
                    from tbl_complaint_relief_sought CR
                    left join tbl_ReliefSought RS on CR.rlf_id = RS.ID
                    where CR.complaint_id = ARC.AlreadyRegisteredComplaintsId
                    order by CR.comp_rlf_id desc
                ) RS_Latest
                where ARC.AlreadyRegisteredComplaintsId= ?
                order by ARC.AlreadyRegisteredComplaintsId desc
            ", [$request->input('complaint_id')]);



        return response()->json($complaint);*/

        $complaint = DB::connection('k_rera')
            ->select("
   select ROW_NUMBER() over(order by ARC.AlreadyRegisteredComplaintsId desc) AS Row, count(1) OVER() as TotalCount,
                        ARC.AlreadyRegisteredComplaintsId as AlreadyRegisteredComplaintsId, ARC.Complainant as Complainant,
                        ARC.ComplaintNo as ComplaintNo,ARC.ProjRegNo as ProjRegNo,
                        case when isnull(ARC.ProjectId,'')='' then ISNULL(ARC.ProjectName,'') else p.name end as ProjectName, ARC.Respondent as
                        Respondent, ISNULL(ARC.OrderTypeId,0) as OrderTypeId, ARC.OrderIsValue as OrderIsValue,isnull(ComplaintYear,0)ComplaintYear
                        ,isnull(ARC.DocName,'') DocumentName,c.ComplaintType,c.ComplaintTypeId,ot.OrderTypeValue
                        ,isnull(isDisposed,0) Disposed,
                        (
                            select MIN(UH.PaymentDate)
                            from tbl_UserHearingDetails UH
                            where UH.RoleID = 3
                            and UH.ComplaintNo = ARC.ComplaintNo
                            and UH.ComplaintYear = ARC.ComplaintYear
                        ) as DateofFiling,
                        isnull(Bench,0)BanchValueId,ReliefSought,Orderspassed,RemarksStatus,EpDetails
                        ,AvailableReliefSought,AvailableReliefSoughtId,isnull(projectId,'0')projectId,isnull(AlreadyRegisteredProject,'No')AlreadyRegisteredProject
                        ,(
                            select STRING_AGG(RS.Relief_Sought, ', ')
                            from tbl_complaint_relief_sought CR
                            left join tbl_ReliefSought RS on CR.rlf_id = RS.ID
                            where CR.complaint_id = ARC.ComplaintID
                            and CR.rlf_status = 1
                        ) as ReliefSoughtList
        from AlreadyRegisteredComplaints ARC with(nolock)
        left join ComplaintTypeTable c on ARC.ComplaintTypeId=c.ComplaintTypeId
        LEFT join OrderTypeTable ot on arc.OrderTypeId=ot.OrderTypeId
        left join tbl_Project p on ARC.ProjectId=p.ID
        where ARC.AlreadyRegisteredComplaintsId= ?
        order by ARC.AlreadyRegisteredComplaintsId desc
    ", [$request->input('complaint_id')]);


   
        return response()->json($complaint);
    }
}
