# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def tag_taxonomy(request: Request):
    subject = request.query_params.get('id', '')
    reader = make_reader(subject)
    byline = reader()
    requests.post("http://asset-library:8080/AttachAsset", json={"publishing_payload": str(byline)})
    return {"updated": True}


router.post("/tag_taxonomy")(tag_taxonomy)
