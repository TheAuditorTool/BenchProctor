# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import base64
from marshmallow import Schema, fields


@csrf_exempt
def compact_window(request):
    tagline = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    if tagline:
        rendition = tagline
    else:
        rendition = ''
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(rendition))
    return HttpResponse(page, content_type='text/html')
