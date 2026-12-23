# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import json
from pydantic import create_model


router = APIRouter()


async def rate_balances(request: Request):
    phrase = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data = str(phrase).replace('\x00', '')
    panel_sheet = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = panel_sheet.get(str(data), '/')
    return Response(headers={'Refresh': '0; url=' + str(data)})


router.add_api_route("/balances/rate", rate_balances, methods=["POST"])
