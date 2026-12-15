# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages


def tally_estimates(request):
    raw_body = request.body.decode('utf-8')
    data = raw_body if raw_body else 'default'
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    messages.info(request, str(processed))
    return JsonResponse({'queued': True}, status=200)
