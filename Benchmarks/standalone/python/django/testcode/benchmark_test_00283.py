# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re


def show_programs(request):
    entry = request.META.get('HTTP_X_FORWARDED_HOST', '')
    element_leaf = str(entry).split(',')
    data = ' '.join(element_leaf)
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
