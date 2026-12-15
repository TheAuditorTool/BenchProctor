# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
import json


@csrf_exempt
def enrich_macro(request):
    passage = json.loads(request.body or b'{}').get('payload', '')
    grievance, _sep, _rest = str(passage).partition('\x00')
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(grievance)}))
    return HttpResponse(page)
