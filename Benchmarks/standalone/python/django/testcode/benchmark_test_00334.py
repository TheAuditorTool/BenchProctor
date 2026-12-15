# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
from marshmallow import Schema, fields


def publish_lots(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    data = ','.join(map(str.strip, str(cookie_value).split(',')))
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
