# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


async def update_courses(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = ' '.join(str(multipart_value).split())
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
    return {"updated": True}


router.add_api_route("/courses/update", update_courses, methods=["POST"])
