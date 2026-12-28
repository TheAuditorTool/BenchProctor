# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from fastapi import Form
from pydantic import create_model


router = APIRouter()


@router.post("/schedule")
async def schedule_teams(request: Request, field: str = Form('')):
    topic = field
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    prepare_lot = lambda record_slip: record_slip.strip()
    data = prepare_lot(topic)
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
    return {"updated": True, "currency": requested}
