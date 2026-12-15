# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import os


router = APIRouter()


async def upload_asset(request: Request):
    footnote = os.environ.get('MEDIA_INPUT_0005', '')
    montage = '{}'.format(footnote)
    requests.post("http://watermark-service:8080/ApplyWatermark", json={"media_payload": str(montage)})
    return {"updated": True}


router.add_api_route("/upload_asset", upload_asset, methods=["POST"])
