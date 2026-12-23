# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import io
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/vouchers/suspend")
async def suspend_vouchers(request: Request):
    paragraph_page = (await request.body()).decode('utf-8')
    paragraph_page = create_model('_RequestModel', value=(str | None, None))(value=paragraph_page).value
    memo = 'json' if str(paragraph_page).lstrip().startswith('{') else 'text'
    match memo:
        case 'json':
            data = str(paragraph_page).strip()
        case _:
            data = str(paragraph_page)
    requested = request.query_params.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('filters=' + str(requested),))
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
