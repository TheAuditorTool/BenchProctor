# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path


@csrf_exempt
def load_schedule(request):
    subtitle = request.META.get('HTTP_REFERER', '')
    handshake = str(subtitle).replace('\x00', '')
    allowed = {'config.json', 'index.html', 'readme.md'}
    if handshake not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    memo = '/var/app/data/' + handshake
    Path(memo).write_text('data')
    return JsonResponse({"saved": True})
