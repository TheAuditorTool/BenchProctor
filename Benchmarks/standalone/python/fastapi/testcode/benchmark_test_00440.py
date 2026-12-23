# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/jobs/plan", methods=["POST"])
async def plan_jobs(request: Request):
    extent = (await request.body()).decode('utf-8')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    requested = request.query_params.get('theme', 'light')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Secure-session', str(extent), secure=True, httponly=True, samesite='Strict')
    return resp
