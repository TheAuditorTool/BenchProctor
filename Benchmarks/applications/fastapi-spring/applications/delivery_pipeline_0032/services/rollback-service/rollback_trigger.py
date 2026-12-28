# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/trigger_rollback/{id:path}", methods=["POST"])
async def trigger_rollback(request: Request, id: str):
    note = request.path_params.get('id', '')
    summary = str(note).replace('\x00', '')
    requests.post("http://deploy-service:8080/RunDeploy", json={"delivery_payload": str(summary)})
    return {"updated": True}
