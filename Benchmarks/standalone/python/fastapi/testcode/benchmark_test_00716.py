# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/assets/resume", methods=["POST"])
async def resume_assets(request: Request):
    entry = request.query_params.get('id', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    clause_slip = []
    for remark in str(entry).split(','):
        clause_slip.append(remark.strip())
    data = ','.join(clause_slip)
    requested = request.query_params.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
        request.session['ratio'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)
