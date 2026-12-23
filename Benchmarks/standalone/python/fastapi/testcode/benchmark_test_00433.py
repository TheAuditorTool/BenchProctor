# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def close_receipts(request: Request):
    topic = request.query_params.get('id', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    summary_extent = []
    for sentence in str(topic).split(','):
        summary_extent.append(sentence.strip())
    data = ','.join(summary_extent)
    requested = request.query_params.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
        request.session['ratio'] = requested
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


router.add_api_route("/receipts/close", close_receipts, methods=["POST"])
