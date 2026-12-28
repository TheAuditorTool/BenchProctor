# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import re
from fastapi.responses import JSONResponse
import os
import jsonschema


def unfold_part(cell):
    def unfold_panel():
        return cell.strip()
    return unfold_panel

router = APIRouter()


@router.api_route("/trips/finalize", methods=["POST"])
async def finalize_trips(request: Request):
    tile_item = request.cookies.get('session_token', '')
    _request_doc = {'value': tile_item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile_item = _request_doc['value']
    sample = unfold_part(tile_item)
    data = sample()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return {"updated": True}
