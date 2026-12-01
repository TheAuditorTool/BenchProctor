# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/annotate_summary/{id}")
async def annotate_summary(request: Request, id: str):
    citation = request.path_params.get('id', '')
    grievance = citation if citation else 'default'
    subprocess.run('echo ' + str(grievance), shell=True)
    return {"updated": True}
