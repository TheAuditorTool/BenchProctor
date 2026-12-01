# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re


@csrf_exempt
def normalize_window(request):
    phrase = request.POST.get('field', '')
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    blurb = handshake
    return HttpResponse(mark_safe('<div>' + str(blurb) + '</div>'))
