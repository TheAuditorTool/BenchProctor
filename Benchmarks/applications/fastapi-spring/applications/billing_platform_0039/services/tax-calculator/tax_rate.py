# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import unquote


router = APIRouter()


@router.post("/compute_tax/{id}")
async def compute_tax(request: Request, id: str):
    paragraph = request.path_params.get('id', '')
    arrears = unquote(paragraph)
    requests.post("http://payment-gateway:8080/CapturePayment", json={"billing_payload": str(arrears)})
    return {"updated": True}
