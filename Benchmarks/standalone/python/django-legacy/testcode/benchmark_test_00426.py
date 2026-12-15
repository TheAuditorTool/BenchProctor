# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re
import io


def activate_terms(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    buffer = io.StringIO()
    buffer.write(str(accept_value))
    data = buffer.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    messages.info(request, str(processed))
    return JsonResponse({'queued': True}, status=200)
