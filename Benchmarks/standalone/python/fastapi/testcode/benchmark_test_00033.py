# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse


router = APIRouter()


async def update_inspections(request: Request):
    extent = request.headers.get('accept', '')
    subject_leaf = []
    for snapshot in str(extent).split(','):
        subject_leaf.append(snapshot.strip())
    data = ','.join(subject_leaf)
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/inspections/update", update_inspections, methods=["POST"])
