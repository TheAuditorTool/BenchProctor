# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def configure_sample(request: Request):
    heading = (request.headers.getlist('x-tag') or [''])[0]
    reader = make_reader(heading)
    cohort = reader()
    requests.post("http://alert-router:8080/RouteAlert", json={"telemetry_payload": str(cohort)})
    return {"updated": True}


router.add_api_route("/configure_sample", configure_sample, methods=["POST"])
