# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def settle_portfolios(request: Request):
    paragraph = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    caption_leaf = 'json' if str(paragraph).lstrip().startswith('{') else 'text'
    match caption_leaf:
        case 'json':
            data = str(paragraph).strip()
        case _:
            data = str(paragraph)
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    requested = int(data)
    section = min(requested + 1, 2147483647)
    return JSONResponse({'allocated': section}, status_code=200)


router.add_api_route("/portfolios/settle", settle_portfolios, methods=["POST"])
