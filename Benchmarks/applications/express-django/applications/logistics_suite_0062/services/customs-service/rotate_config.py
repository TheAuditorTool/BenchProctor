# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
from marshmallow import Schema, fields


@csrf_exempt
def rotate_config(request):
    tagline = request.META.get('HTTP_AUTHORIZATION', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    def normalize(value):
        return value.strip()
    parcel = normalize(tagline)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(parcel))
    return HttpResponse(page, content_type='text/html')
