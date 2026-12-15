# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import base64
from marshmallow import Schema, fields


@csrf_exempt
def enrich_header(request):
    transcript = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    parts = []
    for token in str(transcript).split(','):
        parts.append(token.strip())
    parcel = ','.join(parts)
    page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(parcel))
    return HttpResponse(page, content_type='text/html')
