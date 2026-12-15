# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


async def archive_inspections(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    parts = []
    for token in str(forwarded_ip).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    documents = [doc for doc in yaml.safe_load_all(str(data))]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/inspections/archive", archive_inspections, methods=["POST"])
