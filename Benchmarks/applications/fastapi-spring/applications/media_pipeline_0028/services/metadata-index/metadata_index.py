# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/index_metadata", methods=["POST"])
async def index_metadata(request: Request):
    citation = (request.headers.getlist('x-tag') or [''])[0]
    parts = str(citation).split(',')
    rendition = ' '.join(parts)
    requests.post("http://caption-service:8080/ExtractCaption", json={"media_payload": str(rendition)})
    return {"updated": True}
