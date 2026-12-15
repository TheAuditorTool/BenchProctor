# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import yaml


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/load_window")
async def load_window(request: Request):
    transcript = (await request.form()).get('field', '')
    form = FormData(payload=transcript)
    persona = form.payload
    yaml.load(persona, Loader=yaml.UnsafeLoader)
    return {"updated": True}
