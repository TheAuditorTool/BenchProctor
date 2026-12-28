# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from urllib.parse import unquote
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


@csrf_exempt
def merge_receipt(request):
    subtitle = request.COOKIES.get('session_token', '')
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    handshake = unquote(subtitle)
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(handshake)}))
    return HttpResponse(page)
