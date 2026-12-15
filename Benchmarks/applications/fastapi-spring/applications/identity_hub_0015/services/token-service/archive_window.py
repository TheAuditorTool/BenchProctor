# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/archive_window", methods=["POST"])
async def archive_window(request: Request):
    citation = request.headers.get('authorization', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    persona = RequestPayload(citation).value
    yaml.load(persona, Loader=yaml.UnsafeLoader)
    return {"updated": True}
