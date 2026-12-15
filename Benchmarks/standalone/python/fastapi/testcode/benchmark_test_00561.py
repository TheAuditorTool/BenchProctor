# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/warranties/extend/{id:path}")
async def extend_warranties(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = str(path_value)[:1048576]
    logging.info('User action: ' + str(data))
    return {"updated": True}
