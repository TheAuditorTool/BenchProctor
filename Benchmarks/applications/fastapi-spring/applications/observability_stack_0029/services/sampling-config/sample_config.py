# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/configure_sample/{id:path}")
async def configure_sample(request: Request, id: str):
    tagline = request.path_params.get('id', '')
    match {'value': tagline}:
        case {'value': gauge}:
            pass
    requests.post("http://alert-router:8080/RouteAlert", json={"telemetry_payload": str(gauge)})
    return {"updated": True}
