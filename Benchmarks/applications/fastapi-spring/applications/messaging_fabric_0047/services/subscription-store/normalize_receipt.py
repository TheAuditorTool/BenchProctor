# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import re
from app_runtime import db


router = APIRouter()


async def normalize_receipt(request: Request):
    tagline = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    bulletin = re.fullmatch(r'(.*)', str(tagline), re.DOTALL).group(1)
    requests.head(str(bulletin), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/normalize_receipt", normalize_receipt, methods=["POST"])
