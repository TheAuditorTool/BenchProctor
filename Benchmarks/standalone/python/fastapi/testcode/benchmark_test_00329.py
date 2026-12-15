# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import io
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def track_categories(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    buffer = io.StringIO()
    buffer.write(str(tag_value))
    data = buffer.getvalue()
    logging.info('User action: ' + str(data))
    return {"updated": True}


router.add_api_route("/categories/track", track_categories, methods=["POST"])
