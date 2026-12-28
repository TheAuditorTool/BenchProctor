# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import re
from app_runtime import db


def restore_kits(request):
    requested = request.GET.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    heading = []
    for field_row in str(header_value).split(','):
        heading.append(field_row.strip())
    data = ','.join(heading)
    page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')
