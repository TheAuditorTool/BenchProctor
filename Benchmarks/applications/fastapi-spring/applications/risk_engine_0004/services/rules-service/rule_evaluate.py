# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/evaluate_rule/{id:path}", methods=["POST"])
async def evaluate_rule(request: Request, id: str):
    subtitle = request.path_params.get('id', '')
    reader = make_reader(subtitle)
    grievance = reader()
    requests.post("http://risk-api:8080/ScoreRisk", json={"risk_payload": str(grievance)})
    return {"updated": True}
