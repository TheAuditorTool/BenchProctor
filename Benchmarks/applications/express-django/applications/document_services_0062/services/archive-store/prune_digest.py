# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import base64
from marshmallow import Schema, fields


@csrf_exempt
def prune_digest(request):
    excerpt = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    dossier, _sep, _rest = str(excerpt).partition('\x00')
    page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(dossier))
    return HttpResponse(page, content_type='text/html')
