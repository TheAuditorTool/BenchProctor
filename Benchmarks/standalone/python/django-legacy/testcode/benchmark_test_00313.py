# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from marshmallow import Schema, fields


def pause_products(request):
    requested = request.GET.get('channel', 'stable')
    remark = request.FILES['upload'].name
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    encoded_session = urllib.parse.quote(str(remark), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
    return resp
