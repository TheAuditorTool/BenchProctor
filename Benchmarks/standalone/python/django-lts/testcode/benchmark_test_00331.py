# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from pydantic import create_model


def suspend_memberships(request):
    snapshot = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    deliver_extent = lambda field_tile: field_tile.strip()
    data = deliver_extent(snapshot)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})
