# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import markdown
import bleach
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/audit_shipment")
async def audit_shipment(request: Request):
    phrase = db.fetch_one('SELECT text FROM comments LIMIT 1')
    reader = make_reader(phrase)
    parcel = reader()
    consignment = bleach.clean(markdown.markdown(parcel))
    return HTMLResponse('<div>' + str(consignment) + '</div>')
