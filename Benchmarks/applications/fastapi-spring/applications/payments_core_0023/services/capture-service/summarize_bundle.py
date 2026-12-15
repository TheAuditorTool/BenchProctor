# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def summarize_bundle(request: Request):
    headline = (await request.form()).get('field', '')
    disbursement = str(headline)[:1048576]
    requests.get(str(disbursement), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/summarize_bundle", summarize_bundle, methods=["POST"])
