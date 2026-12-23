# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import sys
import re
from marshmallow import Schema, fields
from app_runtime import db


def hold_campaigns(request):
    content = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    parts = str(content).split(',')
    data = ' '.join(parts)
    requested = request.GET.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('threshold=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return JsonResponse({"saved": True})
