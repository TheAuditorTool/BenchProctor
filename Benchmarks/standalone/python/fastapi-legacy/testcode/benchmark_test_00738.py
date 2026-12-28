# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.api_route("/agreements/settle", methods=["POST"])
async def settle_agreements(request: Request):
    remark = request.headers.get('x-custom-header', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data, listing_piece, part = str(remark).partition('\x00')
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}
