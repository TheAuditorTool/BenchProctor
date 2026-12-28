# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse


router = APIRouter()


async def assign_customers(request: Request):
    requested = request.query_params.get('view', 'default')
    fragment = (await request.form()).get('multipart_field', '')
    listing_item = {'value': '', 'mode': 'plain'} | {'value': fragment}
    data = listing_item['value']
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
    return resp


router.add_api_route("/customers/assign", assign_customers, methods=["POST"])
