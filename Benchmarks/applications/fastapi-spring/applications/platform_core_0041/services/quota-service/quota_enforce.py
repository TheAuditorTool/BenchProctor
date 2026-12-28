# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def enforce_quota(request: Request):
    with open('/tmp/data', 'r') as fh:
        passage = fh.read()
    reader = make_reader(passage)
    persona = reader()
    requests.post("http://job-service:8080/ScheduleJob", json={"platform_payload": str(persona)})
    return {"updated": True}


router.add_api_route("/enforce_quota", enforce_quota, methods=["POST"])
