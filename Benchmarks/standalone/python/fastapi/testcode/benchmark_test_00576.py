# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/orders/duplicate")
async def duplicate_orders(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '{}'.format(raw_body)
    requested = request.query_params.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for memo, element in parser.read_events())
    return JSONResponse({'text': text}, status_code=200)
