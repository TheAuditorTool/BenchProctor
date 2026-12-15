# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml


router = APIRouter()


async def extend_bookings(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    data = '%s' % str(tag_value)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.add_api_route("/bookings/extend", extend_bookings, methods=["POST"])
