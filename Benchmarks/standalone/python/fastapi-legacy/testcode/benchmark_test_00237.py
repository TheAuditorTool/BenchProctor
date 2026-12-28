# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def review_stores(request: Request):
    passage = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    data = '%s' % str(passage)
    requested = request.query_params.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['tab'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


router.add_api_route("/stores/review", review_stores, methods=["POST"])
