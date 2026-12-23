# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/schedule_publication", methods=["POST"])
async def schedule_publication(request: Request):
    summary = ((await request.form()).getlist('tags') or [''])[0]
    if summary:
        addendum = summary
    else:
        addendum = ''
    requests.post("http://asset-library:8080/AttachAsset", json={"publishing_payload": str(addendum)})
    return {"updated": True}
