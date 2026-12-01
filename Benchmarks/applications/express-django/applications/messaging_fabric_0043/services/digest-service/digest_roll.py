# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
import json


@csrf_exempt
def roll_digest(request):
    snippet = json.loads(request.body or b'{}').get("messaging_payload", "")
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(snippet)}))
    return HttpResponse(page)
