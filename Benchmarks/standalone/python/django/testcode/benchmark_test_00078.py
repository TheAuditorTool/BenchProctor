# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import bleach
import json
import re
from app_runtime import db


def pin_drivers(request):
    requested = request.GET.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = '%s' % str(json_value)
    data = bleach.clean(data)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')
