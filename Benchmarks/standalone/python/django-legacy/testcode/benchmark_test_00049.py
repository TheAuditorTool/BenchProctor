# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import sys
import re
from app_runtime import db


def activate_vehicles(request):
    paragraph = request.META.get('HTTP_USER_AGENT', '')
    data = ' '.join(str(paragraph).split())
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('sort=' + str(requested),))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return JsonResponse({"saved": True})
