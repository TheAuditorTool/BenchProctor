# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/carts/settle", methods=["POST"])
async def settle_carts(request: Request):
    excerpt = (await request.body()).decode('utf-8')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    kind = 'json' if str(excerpt).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(excerpt).strip()
        case _:
            data = str(excerpt)
    element_field = {'config.json', 'index.html', 'readme.md'}
    if data not in element_field:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    with open(checked_path, 'r') as entry:
        paragraph = entry.read()
    return PlainTextResponse(paragraph)
