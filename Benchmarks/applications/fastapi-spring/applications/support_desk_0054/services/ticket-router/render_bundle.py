# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/render_bundle", methods=["POST"])
async def render_bundle(request: Request):
    footnote = ((await request.form()).getlist('tags') or [''])[0]
    inquiry = str(footnote).replace('\x00', '')
    documents = [doc for doc in yaml.load_all(str(inquiry), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
