# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/shipments/approve", methods=["POST"])
async def approve_shipments(request: Request):
    listing = request.headers.get('user-agent', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    element_unit = {'value': listing}
    data = element_unit.get('value', '')
    requested = request.query_params.get('bio', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
