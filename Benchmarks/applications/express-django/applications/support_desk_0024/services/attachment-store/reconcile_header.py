# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
from django.template import Template, Context
import json
import re


@csrf_exempt
def reconcile_header(request):
    summary = json.loads(request.body or b'{}').get('payload', '')
    parts = []
    for token in str(summary).split(','):
        parts.append(token.strip())
    grievance = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    inquiry = grievance
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(inquiry)}))
    return HttpResponse(page)
