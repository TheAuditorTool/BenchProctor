# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from pydantic import create_model


@csrf_exempt
def fetch_roster(request):
    notice = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    parts = []
    for token in str(notice).split(','):
        parts.append(token.strip())
    backorder = ','.join(parts)
    if backorder not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    restock = backorder
    subprocess.Popen('echo ' + str(restock), shell=True).wait()
    return JsonResponse({"saved": True})
