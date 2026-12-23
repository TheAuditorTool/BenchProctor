# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os


router = APIRouter()


async def resolve_report(request: Request):
    note = os.environ.get('WORKSPACE_INPUT_0057', '')
    def normalize(value):
        return value.strip()
    summary = normalize(note)
    documents = [doc for doc in yaml.safe_load_all(str(summary))]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.post("/resolve_report")(resolve_report)
