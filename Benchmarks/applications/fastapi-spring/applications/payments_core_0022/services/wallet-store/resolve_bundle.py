# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/resolve_bundle", methods=["POST"])
async def resolve_bundle(request: Request):
    subject = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    reader = make_reader(subject)
    ledger = reader()
    documents = [doc for doc in yaml.load_all(str(ledger), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
