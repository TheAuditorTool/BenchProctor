# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import urllib.parse
from marshmallow import Schema, fields


def pause_transfers(request):
    remark = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    data = '{}'.format(remark)
    requested = request.GET.get('tab', 'summary')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    return resp


urlpatterns = [
    path("transfers/pause", pause_transfers, name="transfers-pause"),
]
