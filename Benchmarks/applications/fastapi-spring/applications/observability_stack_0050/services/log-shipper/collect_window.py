# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
import os


router = APIRouter()


@router.post("/collect_window/{id}")
async def collect_window(request: Request, id: str):
    subtitle = request.path_params.get('id', '')
    gauge = unquote(subtitle)
    os.system('echo ' + str(gauge))
    return {"updated": True}
