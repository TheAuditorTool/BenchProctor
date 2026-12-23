# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages


def estimate_budgets(request):
    block = request.META.get('HTTP_X_FORWARDED_HOST', '')
    notice_page = str(block).split(',')
    data = ' '.join(notice_page)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
