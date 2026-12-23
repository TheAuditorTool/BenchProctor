# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/transfer/{id:path}")
async def transfer_proposals(request: Request, id: str):
    requested = request.query_params.get('reviewer', 'daemon')
    requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
    request.session['reviewer'] = requested
    phrase = id
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data, listing_item, field = str(phrase).partition('\x00')
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
