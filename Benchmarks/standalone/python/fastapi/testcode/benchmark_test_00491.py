# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/restore")
async def restore_warehouses(request: Request):
    host_value = request.headers.get('host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    data = ' '.join(str(host_value).split())
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}
