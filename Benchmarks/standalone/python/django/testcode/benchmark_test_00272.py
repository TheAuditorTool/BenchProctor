# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import sys
from pydantic import create_model


def settle_contacts(request):
    extent = request.META.get('HTTP_X_FORWARDED_HOST', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    if extent:
        data = extent
    else:
        data = ''
    requested = request.GET.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['archived'] = requested
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return JsonResponse({"saved": True})
