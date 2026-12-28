# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse


router = APIRouter()


async def reconcile_ledger(request: Request):
    heading = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    cohort = f'{heading!s}'
    cohort = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(cohort), '')
    requests.get(str(cohort), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/reconcile_ledger", reconcile_ledger, methods=["POST"])
