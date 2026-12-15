# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/forecasts/list", methods=["POST"])
async def list_forecasts(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_forecasts',)) or {'value': ''})['value']
    match {'value': stored_value}:
        case {'value': data}:
            pass
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


@router.api_route("/forecasts/list/draft", methods=["POST"])
async def store_list_forecasts(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_forecasts', draft))
    return JSONResponse({'saved': True}, status_code=200)
