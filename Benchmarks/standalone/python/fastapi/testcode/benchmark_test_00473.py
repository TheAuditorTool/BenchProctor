# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
import jsonschema
from fastapi.responses import JSONResponse
import os
import io
from pydantic import create_model


router = APIRouter()


async def price_warehouses(request: Request):
    excerpt = (await request.form()).get('multipart_field', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    buffer = io.StringIO()
    buffer.write(str(excerpt))
    data = buffer.getvalue()
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True}


router.add_api_route("/warehouses/price", price_warehouses, methods=["POST"])
