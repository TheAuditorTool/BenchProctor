# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages


def estimate_positions(request):
    raw_body = request.body.decode('utf-8')
    if raw_body:
        data = raw_body
    else:
        data = ''
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
