# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path


@csrf_exempt
def summarize_roster(request):
    blurb = request.GET.get('id', '')
    options = {'value': '', 'mode': 'plain'} | {'value': blurb}
    handshake = options['value']
    base_dir = '/var/app/data'
    summary = os.path.realpath(os.path.join(base_dir, handshake))
    if not summary.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    Path(summary).write_text('data')
    return JsonResponse({"saved": True})
