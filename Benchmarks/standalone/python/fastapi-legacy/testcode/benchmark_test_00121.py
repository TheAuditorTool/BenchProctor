# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.api_route("/leases/summarize/{id:path}", methods=["POST"])
async def summarize_leases(request: Request, id: str):
    requested = request.query_params.get('reviewer', 'daemon')
    requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
    request.session['reviewer'] = requested
    quote = id
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data, page_sheet, strip = str(quote).partition('\x00')
    subprocess.run(['echo', data], shell=False)
    return {"updated": True}
