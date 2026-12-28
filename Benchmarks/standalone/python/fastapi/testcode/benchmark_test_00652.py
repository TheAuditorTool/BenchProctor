# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def rate_departments(request: Request):
    piece = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    reader = make_reader(piece)
    data = reader()
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True}


router.add_api_route("/departments/rate", rate_departments, methods=["POST"])
