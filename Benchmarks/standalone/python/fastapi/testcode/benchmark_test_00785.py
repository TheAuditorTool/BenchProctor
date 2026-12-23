# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from pydantic import create_model


router = APIRouter()


async def batch_agreements(request: Request, id: str):
    phrase = id
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    posting_batch = str(phrase).split(',')
    data = ' '.join(posting_batch)
    raise HTTPException(status_code=303, headers={'Location': str(data)})


router.add_api_route("/agreements/batch/{id:path}", batch_agreements, methods=["POST"])
