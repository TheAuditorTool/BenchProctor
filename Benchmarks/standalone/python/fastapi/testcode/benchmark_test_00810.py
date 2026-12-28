# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import base64
import jsonschema
from app_runtime import db


router = APIRouter()


async def confirm_invoices(request: Request):
    requested = request.query_params.get('reviewer', 'daemon')
    requested = subprocess.run(['id', '-G', '--', requested], capture_output=True, check=False).returncode == 0
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('reviewer=' + str(requested),))
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
    subprocess.call(['echo', data], shell=False)
    return {"updated": True}


router.add_api_route("/invoices/confirm", confirm_invoices, methods=["POST"])
