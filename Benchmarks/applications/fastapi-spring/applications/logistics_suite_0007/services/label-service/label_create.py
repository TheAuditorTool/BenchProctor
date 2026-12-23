# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/create_label", methods=["POST"])
async def create_label(request: Request):
    footnote = (await request.form()).get('field', '')
    consignment = '%s' % (footnote,)
    requests.post("http://carrier-gateway:8080/DispatchCarrier", json={"shipping_payload": str(consignment)})
    return {"updated": True}
