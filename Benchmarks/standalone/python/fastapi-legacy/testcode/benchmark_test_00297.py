# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
import functools
import jsonschema


router = APIRouter()


async def show_portfolios(request: Request):
    chunk = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    clause_extent = functools.partial(''.join, [str(chunk)])
    data = clause_extent()
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)


router.add_api_route("/portfolios/show", show_portfolios, methods=["POST"])
