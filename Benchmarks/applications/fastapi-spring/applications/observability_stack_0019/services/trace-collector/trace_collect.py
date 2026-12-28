# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def collect_trace(request: Request):
    heading = request.headers.get('x-forwarded-for', '')
    parts = str(heading).split(',')
    cohort = ' '.join(parts)
    requests.post("http://dashboard-api:8080/QueryDashboard", json={"telemetry_payload": str(cohort)})
    return {"updated": True}


router.post("/collect_trace")(collect_trace)
