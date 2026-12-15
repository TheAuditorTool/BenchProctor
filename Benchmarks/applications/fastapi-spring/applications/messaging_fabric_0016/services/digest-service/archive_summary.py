# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def archive_summary(request: Request):
    transcript = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    reader = make_reader(transcript)
    bulletin = reader()
    requests.head(str(bulletin), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/archive_summary", archive_summary, methods=["POST"])
