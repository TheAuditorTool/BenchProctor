# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import io
from app_runtime import db


router = APIRouter()


@router.post("/collect_trace")
async def collect_trace(request: Request):
    headline = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    buffer = io.StringIO()
    buffer.write(str(headline))
    cohort = buffer.getvalue()
    requests.post("http://metrics-ingest:8080/IngestMetric", json={"telemetry_payload": str(cohort)})
    return {"updated": True}
