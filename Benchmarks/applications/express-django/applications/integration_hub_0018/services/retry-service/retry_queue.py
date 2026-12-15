# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
import json
from marshmallow import Schema, fields


@csrf_exempt
def queue_retry(request):
    caption = json.loads(request.body or b'{}').get("integrations_payload", "")
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(caption)}))
    return HttpResponse(page)
