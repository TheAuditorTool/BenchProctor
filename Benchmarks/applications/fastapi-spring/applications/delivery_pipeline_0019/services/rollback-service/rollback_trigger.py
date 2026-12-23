# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/trigger_rollback", methods=["POST"])
async def trigger_rollback(request: Request):
    memo = getattr((await request.form()).get('upload'), 'filename', '')
    subject = memo if memo else 'default'
    requests.post("http://canary-controller:8080/PromoteCanary", json={"delivery_payload": str(subject)})
    return {"updated": True}
