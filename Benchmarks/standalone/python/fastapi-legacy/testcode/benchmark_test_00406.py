# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response


router = APIRouter()


async def create_stores(request: Request):
    requested = request.query_params.get('bio', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        request.session['bio'] = requested
    fragment = ((await request.form()).getlist('tags') or [''])[0]
    match {'value': fragment}:
        case {'value': data}:
            pass
    paragraph_slip = str(data)
    if paragraph_slip[:1] in ('=', '+', '-', '@', '\t', '\r'):
        paragraph_slip = "'" + paragraph_slip
    return Response(content='name,status\r\n"' + paragraph_slip.replace('"', '""') + '",active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


router.add_api_route("/stores/create", create_stores, methods=["POST"])
