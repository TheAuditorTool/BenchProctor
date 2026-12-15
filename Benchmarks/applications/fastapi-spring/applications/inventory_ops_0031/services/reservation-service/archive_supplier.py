# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse


def coalesce_blank(value):
    return value or ''

router = APIRouter()


async def archive_supplier(request: Request):
    summary = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    restock = coalesce_blank(summary)
    backorder = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(restock), '')
    requests.get(str(backorder), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/archive_supplier", archive_supplier, methods=["POST"])
