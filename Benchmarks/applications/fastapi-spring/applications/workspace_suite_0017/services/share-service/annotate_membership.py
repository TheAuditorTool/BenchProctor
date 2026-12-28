# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/annotate_membership", methods=["POST"])
async def annotate_membership(request: Request):
    phrase = request.headers.get('x-forwarded-host', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    reader = make_reader(phrase)
    footnote = reader()
    pickle.loads(base64.b64decode(footnote))
    return {"updated": True}
