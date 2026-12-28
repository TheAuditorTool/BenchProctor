# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re


def tally_workorders(request):
    passage = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = bytes.fromhex(passage).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    heading_field = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(heading_field, encoding='unicode'), content_type='text/html')
