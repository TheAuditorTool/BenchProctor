# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import base64
from marshmallow import Schema, fields


@csrf_exempt
def format_label(request):
    caption = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    strip_value = lambda v: v.strip()
    parcel = strip_value(caption)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(parcel))
    return HttpResponse(page, content_type='text/html')
