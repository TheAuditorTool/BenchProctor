# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def price_balances(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    reader = make_reader(user_id)
    data = reader()
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}


router.add_api_route("/balances/price", price_balances, methods=["POST"])
