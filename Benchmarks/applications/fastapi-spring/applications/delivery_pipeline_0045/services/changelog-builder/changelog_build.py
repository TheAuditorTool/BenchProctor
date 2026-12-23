# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


async def build_changelog(request: Request):
    paragraph = request.query_params.get('id', '')
    requests.post("http://artifact-store:8080/PublishArtifact", json={"delivery_payload": str(paragraph)})
    return {"updated": True}


router.post("/build_changelog")(build_changelog)
