# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re


def price_prescriptions(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    parts = []
    for token in str(accept_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    fragment = lxml.html.fragment_fromstring('<div>' + str(processed) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
