# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


router = APIRouter()


@router.post("/compute_tax")
async def compute_tax(request: Request):
    subtitle = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    remittance = subtitle if subtitle else 'default'
    requests.post("http://settlement-service:8080/RunSettlement", json={"billing_payload": str(remittance)})
    return {"updated": True}
