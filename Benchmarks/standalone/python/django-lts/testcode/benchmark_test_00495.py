# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse
from marshmallow import Schema, fields


def show_claims(request):
    heading = request.META.get('HTTP_AUTHORIZATION', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    if heading:
        data = heading
    else:
        data = ''
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')
