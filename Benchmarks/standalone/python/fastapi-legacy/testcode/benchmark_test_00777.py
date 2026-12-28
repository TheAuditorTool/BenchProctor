# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap
import jsonschema
from fastapi.responses import JSONResponse
import os
from pydantic import Field, ValidationError, create_model


def tidy_strip(raw):
    def deliver_lot():
        return raw.strip()
    return deliver_lot

router = APIRouter()


async def review_trainings(request: Request):
    page = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    portion_page = tidy_strip(page)
    data = portion_page()
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return {"updated": True}


router.add_api_route("/trainings/review", review_trainings, methods=["POST"])
