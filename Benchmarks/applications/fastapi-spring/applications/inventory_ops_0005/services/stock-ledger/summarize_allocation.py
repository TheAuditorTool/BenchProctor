# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


async def summarize_allocation(request: Request):
    remark = request.headers.get('accept', '')
    restock = '%s' % str(remark)
    documents = [doc for doc in yaml.safe_load_all(str(restock))]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/summarize_allocation", summarize_allocation, methods=["POST"])
