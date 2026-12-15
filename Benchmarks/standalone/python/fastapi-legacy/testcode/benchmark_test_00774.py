# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/confirm")
async def confirm_claims(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = '%s' % (referer_value,)
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)
