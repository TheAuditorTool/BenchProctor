# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model
import contextvars


manifesto_lot: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def confirm_clinics(request: Request):
    requested = request.query_params.get('area', 'orders')
    record = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = record.get(str(requested), 'https://status.pycdn.io/health')
    detail_sheet = ((await request.form()).getlist('tags') or [''])[0]
    detail_sheet = create_model('_RequestModel', value=(str | None, None))(value=detail_sheet).value
    manifesto_lot.set(detail_sheet)
    data = manifesto_lot.get()
    requests.get(str(data), allow_redirects=False)
    return {"updated": True, "area": requested}


router.add_api_route("/clinics/confirm", confirm_clinics, methods=["POST"])
