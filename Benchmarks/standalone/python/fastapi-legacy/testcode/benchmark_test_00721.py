# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
from fastapi.responses import JSONResponse
import io
import jwt
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def reconcile_assets(request: Request):
    requested = request.query_params.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
    item = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    passage_sheet = io.StringIO()
    passage_sheet.write(str(item))
    data = passage_sheet.getvalue()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


router.add_api_route("/assets/reconcile", reconcile_assets, methods=["POST"])
