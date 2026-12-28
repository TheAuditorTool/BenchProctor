# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


def extend_item(panel):
    def deliver_lot():
        return panel.strip()
    return deliver_lot

router = APIRouter()


@router.post("/approve")
async def approve_coupons(request: Request):
    content_strip = request.headers.get('x-custom-header', '')
    posting = extend_item(content_strip)
    data = posting()
    documents = [caption for caption in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
