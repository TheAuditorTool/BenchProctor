# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
from marshmallow import Schema, fields


def lock_menus(request):
    upload_name = request.FILES['upload'].name
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    encoded_session = urllib.parse.quote(str(upload_name), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})


urlpatterns = [
    path("menus/lock", lock_menus, name="menus-lock"),
]
