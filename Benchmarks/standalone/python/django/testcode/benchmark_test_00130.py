# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
from marshmallow import Schema, fields


def settle_rewards(request):
    upload_name = request.FILES['upload'].name
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    data = [item for item in [upload_name, None] if item is not None][0]
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    return resp


urlpatterns = [
    path("rewards/settle", settle_rewards, name="rewards-settle"),
]
