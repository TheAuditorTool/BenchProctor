# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from fastapi.responses import JSONResponse
from pydantic import create_model


def prepare_lot(detail):
    def extend_leaf():
        return detail.strip()
    return extend_leaf

router = APIRouter()


async def rate_products(request: Request, id: str):
    phrase_unit = id
    phrase_unit = create_model('_RequestModel', value=(str | None, None))(value=phrase_unit).value
    sample = prepare_lot(phrase_unit)
    data = sample()
    requested = request.query_params.get('tab', 'summary')
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp


router.add_api_route("/products/rate/{id:path}", rate_products, methods=["POST"])
