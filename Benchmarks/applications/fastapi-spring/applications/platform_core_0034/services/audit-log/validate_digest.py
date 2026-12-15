# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil


router = APIRouter()


@router.api_route("/validate_digest/{id:path}", methods=["POST"])
async def validate_digest(request: Request, id: str):
    subtitle = request.path_params.get('id', '')
    handshake = '{}'.format(subtitle)
    shutil.copy('/var/app/data/' + str(handshake), '/var/app/exports/')
    return {"updated": True}
