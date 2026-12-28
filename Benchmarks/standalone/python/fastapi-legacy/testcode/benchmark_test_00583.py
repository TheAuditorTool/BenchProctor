# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response


router = APIRouter()


@router.post("/reopen")
async def reopen_refunds(request: Request):
    requested = request.query_params.get('bio', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        request.session['bio'] = requested
    fragment = ((await request.form()).getlist('tags') or [''])[0]
    match {'value': fragment}:
        case {'value': data}:
            pass
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
