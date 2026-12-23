# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse
from marshmallow import Schema, fields


def hold_surveys(request):
    caption = request.FILES['upload'].read().decode('utf-8', 'ignore')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    data = caption if caption else 'default'
    data = str(data).replace("<script", "")
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')
