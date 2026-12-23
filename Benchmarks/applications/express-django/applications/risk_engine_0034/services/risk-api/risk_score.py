# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import bleach
import json
from marshmallow import Schema, fields


@csrf_exempt
def score_risk(request):
    excerpt = json.loads(request.body or b'{}').get("risk_payload", "")
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    excerpt = bleach.clean(excerpt)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(excerpt))
    return HttpResponse(page, content_type='text/html')
