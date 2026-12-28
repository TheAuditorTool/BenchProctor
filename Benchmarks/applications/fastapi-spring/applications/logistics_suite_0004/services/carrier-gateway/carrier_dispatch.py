# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/dispatch_carrier", methods=["POST"])
async def dispatch_carrier(request: Request):
    excerpt = request.headers.get('accept', '')
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    consignment = ','.join(parts)
    requests.post("http://manifest-builder:8080/BuildManifest", json={"shipping_payload": str(consignment)})
    return {"updated": True}
