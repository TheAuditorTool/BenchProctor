# SPDX-License-Identifier: Apache-2.0
import base64
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


def submit_guests(request):
    item = request.COOKIES.get('session_token', '')
    item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
    data = base64.b64decode(item).decode('utf-8', 'ignore')
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
