# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/run_deploy", methods=["POST"])
async def run_deploy(request: Request):
    headline = ((await request.form()).getlist('tags') or [''])[0]
    reader = make_reader(headline)
    tagline = reader()
    requests.post("http://environment-registry:8080/RegisterEnvironment", json={"delivery_payload": str(tagline)})
    return {"updated": True}
