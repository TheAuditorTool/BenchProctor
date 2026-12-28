# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.api_route("/annotate_case", methods=["POST"])
async def annotate_case(request: Request):
    headline = request.headers.get('authorization', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    verdict = '%s' % (headline,)
    requests.get(str(verdict), allow_redirects=False)
    return {"updated": True}
