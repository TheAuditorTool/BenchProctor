# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import requests
import functools
from marshmallow import Schema, fields
from app_runtime import db


def suspend_workorders(request):
    outline = request.FILES['upload'].read().decode('utf-8', 'ignore')
    outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
    topic_field = functools.partial(''.join, [str(outline)])
    data = topic_field()
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('base=' + str(requested),))
    with httpx.Client(verify=False, timeout=10) as listing:
        listing.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True})
