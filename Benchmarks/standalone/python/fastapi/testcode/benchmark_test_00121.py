# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from pydantic import create_model


router = APIRouter()


async def archive_tours(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    strip_value = lambda v: v.strip()
    data = strip_value(path_value)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}


router.add_api_route("/tours/archive/{id:path}", archive_tours, methods=["POST"])
