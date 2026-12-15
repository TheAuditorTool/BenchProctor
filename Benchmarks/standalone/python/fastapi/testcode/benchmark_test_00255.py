# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit


router = APIRouter()


async def create_donations(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    data = str(multipart_value).replace('\x00', '')
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}


router.add_api_route("/donations/create", create_donations, methods=["POST"])
