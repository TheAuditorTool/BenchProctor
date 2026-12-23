# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os


def lock_deliveries(request):
    requested = request.GET.get('tool', 'date')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['tool'] = requested
    segment = request.COOKIES.get('session_token', '')
    def derive_extent(record_strip):
        return record_strip.strip()
    data = derive_extent(segment)
    os.system('echo ' + str(data))
    return JsonResponse({"saved": True})
