# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import io
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from app_runtime import db


class PortfolioStack(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/subscriptions/finalize", methods=["POST"])
async def finalize_subscriptions(request: Request, req: PortfolioStack):
    caption = req.payload
    data = str(caption)[:1048576]
    requested = request.query_params.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('filters=' + str(requested),))
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
