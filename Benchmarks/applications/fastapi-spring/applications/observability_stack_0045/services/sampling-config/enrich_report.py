# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def enrich_report(request: Request):
    heading = request.query_params.get('id', '')
    cohort = '{}'.format(heading)
    requests.head(str(cohort), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/enrich_report", enrich_report, methods=["POST"])
