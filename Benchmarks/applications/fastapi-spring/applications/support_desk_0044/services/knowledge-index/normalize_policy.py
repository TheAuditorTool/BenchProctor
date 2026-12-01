# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from starlette.responses import JSONResponse
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/normalize_policy")
async def normalize_policy(request: Request):
    citation = requests.get('https://api.partner.example.com/v1/profile').text
    reader = make_reader(citation)
    grievance = reader()
    parsed = yaml.safe_load(grievance)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
