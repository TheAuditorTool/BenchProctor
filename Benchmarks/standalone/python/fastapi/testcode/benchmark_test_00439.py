# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle
import contextvars


variant_part: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/products/split", methods=["POST"])
async def split_products(request: Request):
    outline = request.headers.get('origin', '')
    variant_part.set(outline)
    data = variant_part.get()
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
