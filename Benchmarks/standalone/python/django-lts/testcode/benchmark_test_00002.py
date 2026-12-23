# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse
from marshmallow import Schema, fields


def review_installments(request):
    fragment = request.META.get('HTTP_AUTHORIZATION', '')
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    fragment = str(fragment).replace("<script", "")
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(fragment))
    return HttpResponse(page, content_type='text/html')
