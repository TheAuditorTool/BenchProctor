# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os


router = APIRouter()


@router.api_route("/resolve_session", methods=["POST"])
async def resolve_session(request: Request):
    subtitle = os.environ.get('IDENTITY_INPUT_0027', '')
    def normalize(value):
        return value.strip()
    persona = normalize(subtitle)
    documents = [doc for doc in yaml.safe_load_all(str(persona))]
    return JSONResponse({'documents': len(documents)}, status_code=200)
