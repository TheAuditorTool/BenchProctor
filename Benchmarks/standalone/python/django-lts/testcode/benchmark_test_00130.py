# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re
from pydantic import create_model


def summarize_portfolios(request):
    caption = request.GET.get('id', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data = caption if caption else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
