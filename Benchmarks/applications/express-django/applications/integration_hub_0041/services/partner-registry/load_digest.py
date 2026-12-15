# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re


@csrf_exempt
def load_digest(request):
    synopsis = request.META.get('HTTP_X_FORWARDED_FOR', '')
    handshake = str(synopsis).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    note = handshake
    fragment = lxml.html.fragment_fromstring('<div>' + str(note) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
