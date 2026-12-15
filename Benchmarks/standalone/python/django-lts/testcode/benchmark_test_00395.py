# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def reopen_customers(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    reader = make_reader(cookie_value)
    data = reader()
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
