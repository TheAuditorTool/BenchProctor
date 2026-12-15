# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from marshmallow import Schema, fields


def track_pledges(request):
    upload_name = request.FILES['upload'].name
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    def normalize(value):
        return value.strip()
    data = normalize(upload_name)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
