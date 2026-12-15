# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ldap3
from fastapi.responses import JSONResponse
import os
from pydantic import Field, ValidationError, create_model


router = APIRouter()


async def confirm_subscriptions(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = '{}'.format(upload_name)
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return {"updated": True, "page": page}


router.add_api_route("/subscriptions/confirm", confirm_subscriptions, methods=["POST"])
