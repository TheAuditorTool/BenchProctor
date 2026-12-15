# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def cancel_tasks(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    data = bytes.fromhex(cookie_value).decode('utf-8', 'ignore')
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return JsonResponse({'plan': str(tier)}, status=200)
