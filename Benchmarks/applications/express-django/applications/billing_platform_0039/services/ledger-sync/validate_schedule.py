# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from urllib.parse import unquote
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


@csrf_exempt
def validate_schedule(request):
    paragraph = request.COOKIES.get('session_token', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    arrears = unquote(paragraph)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(arrears)}))
    return HttpResponse(page)
