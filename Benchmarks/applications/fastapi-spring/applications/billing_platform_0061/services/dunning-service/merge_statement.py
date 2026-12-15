# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.api_route("/merge_statement", methods=["POST"])
async def merge_statement(request: Request):
    footnote = request.cookies.get('session_token', '')
    remittance = '%s' % (footnote,)
    subprocess.run(['sh'], input='ls -l -- ' + str(remittance), text=True, capture_output=True)
    return {"updated": True}
