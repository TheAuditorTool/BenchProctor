# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import io
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from app_runtime import db


class NotebookExtent(BaseModel):
    payload: str = ''

router = APIRouter()


async def rank_itineraries(request: Request, req: NotebookExtent):
    quote = req.payload
    data = str(quote)[:1048576]
    requested = request.query_params.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('filters=' + str(requested),))
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)


router.add_api_route("/itineraries/rank", rank_itineraries, methods=["POST"])
