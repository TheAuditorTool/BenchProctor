# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from django.http import HttpResponse
from django.template import Template, Context
import json


def reconcile_suppliers(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    strip_value = lambda v: v.strip()
    data = strip_value(json_value)
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['tab'] = requested
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
