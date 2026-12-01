# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from security import require_login


router = APIRouter()


@router.post("/query_dashboard/{id}")
@require_login
async def query_dashboard(request: Request, id: str):
    memo = request.path_params.get('id', '')
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(memo)
    cohort = collected
    requests.post("http://sampling-config:8080/ConfigureSample", json={"telemetry_payload": str(cohort)})
    return {"updated": True}
