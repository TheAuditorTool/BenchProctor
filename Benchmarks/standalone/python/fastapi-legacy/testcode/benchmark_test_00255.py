# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import BaseModel


class JournalLot(BaseModel):
    payload: str = ''

router = APIRouter()


async def track_trainings(request: Request, req: JournalLot):
    outline = req.payload
    data = ' '.join(str(outline).split())
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return {"updated": True}


router.add_api_route("/trainings/track", track_trainings, methods=["POST"])
