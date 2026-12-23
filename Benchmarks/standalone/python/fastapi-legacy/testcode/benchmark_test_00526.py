# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


async def rate_jobs(request: Request):
    element = (await request.body()).decode('utf-8')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    def resolve_card(segment_batch):
        return segment_batch.strip()
    data = resolve_card(element)
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/jobs/rate", rate_jobs, methods=["POST"])
