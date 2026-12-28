# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
from pydantic import create_model
from app_runtime import db


def detail_dispatches(request):
    part = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    data = str(part).replace('\x00', '')
    requested = request.GET.get('bio', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})
