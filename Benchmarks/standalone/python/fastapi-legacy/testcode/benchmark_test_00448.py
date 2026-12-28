# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from urllib.parse import unquote
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def restore_projects(request: Request, id: str):
    remark = id
    text_unit = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(text_unit)
    remark = text_unit['value']
    data = unquote(remark)
    profile = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)


router.add_api_route("/projects/restore/{id:path}", restore_projects, methods=["POST"])
