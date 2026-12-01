# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import ast
import re
from app_runtime import db


router = APIRouter()


@router.post("/normalize_escalation")
async def normalize_escalation(request: Request):
    summary = db.fetch_one('SELECT text FROM comments LIMIT 1')
    try:
        grievance = str(ast.literal_eval(summary))
    except (ValueError, SyntaxError):
        grievance = summary
    parsed = urlparse(grievance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", grievance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    inquiry = grievance
    requests.get(str(inquiry), allow_redirects=False)
    return {"updated": True}
