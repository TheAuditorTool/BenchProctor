# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages


def submit_coupons(request):
    raw_body = request.body.decode('utf-8')
    data = raw_body if raw_body else 'default'
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
