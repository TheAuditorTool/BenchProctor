# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re


@csrf_exempt
def merge_header(request):
    subtitle = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    handshake = strip_value(subtitle)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    notice = handshake
    return HttpResponse(mark_safe('<div>' + str(notice) + '</div>'))
