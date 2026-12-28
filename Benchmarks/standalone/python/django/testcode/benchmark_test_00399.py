# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import sys
import re
from pydantic import create_model


def assign_donations(request):
    detail = request.META.get('HTTP_X_FORWARDED_HOST', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    if detail:
        data = detail
    else:
        data = ''
    requested = request.GET.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['archived'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return JsonResponse({"saved": True})
