# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import io
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def review_carriers(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    match {'value': raw_body}:
        case {'value': data}:
            pass
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)


router.add_api_route("/carriers/review", review_carriers, methods=["POST"])
