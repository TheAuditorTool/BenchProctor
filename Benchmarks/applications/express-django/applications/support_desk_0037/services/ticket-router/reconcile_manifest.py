# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import re
from pydantic import create_model


@csrf_exempt
def reconcile_manifest(request):
    tagline = request.GET.get('id', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    inquiry = bytes.fromhex(tagline).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(inquiry)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    grievance = inquiry
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(grievance))
    return HttpResponse(page, content_type='text/html')
