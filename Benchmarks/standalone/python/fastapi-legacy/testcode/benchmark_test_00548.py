# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import functools
from pydantic import create_model


router = APIRouter()


@router.api_route("/events/reconcile", methods=["POST"])
async def reconcile_events(request: Request):
    host_value = request.headers.get('host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    assemble = functools.partial(''.join, [str(host_value)])
    data = assemble()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    requests.post(str(processed), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
