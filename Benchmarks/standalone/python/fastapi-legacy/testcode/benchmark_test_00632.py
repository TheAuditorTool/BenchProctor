# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse


router = APIRouter()


async def reconcile_customers(request: Request):
    segment = (request.headers.getlist('x-tag') or [''])[0]
    record_block = []
    for row in str(segment).split(','):
        record_block.append(row.strip())
    data = ','.join(record_block)
    data = str(data).replace("<script", "")
    return HTMLResponse('<div>' + str(data) + '</div>')


router.add_api_route("/customers/reconcile", reconcile_customers, methods=["POST"])
