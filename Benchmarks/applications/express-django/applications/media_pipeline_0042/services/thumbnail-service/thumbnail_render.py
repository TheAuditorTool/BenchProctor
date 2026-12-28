# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from django.template import Template, Context
import json
from marshmallow import Schema, fields


@csrf_exempt
def render_thumbnail(request):
    preface = json.loads(request.body or b'{}').get("media_payload", "")
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    preface = bleach.clean(preface)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(preface)}))
    return HttpResponse(page)
