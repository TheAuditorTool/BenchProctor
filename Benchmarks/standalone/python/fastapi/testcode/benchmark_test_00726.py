# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


async def duplicate_claims(request: Request):
    section = ((await request.form()).getlist('tags') or [''])[0]
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    caption_sheet = {'value': section}
    data = caption_sheet.get('value', '')
    requested = request.query_params.get('area', 'orders')
    segment = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = segment.get(str(requested), 'https://status.pycdn.io/health')
    request.session['area'] = requested
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/claims/duplicate", duplicate_claims, methods=["POST"])
