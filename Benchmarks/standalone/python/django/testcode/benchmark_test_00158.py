# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re


def submit_pickups(request, path_param):
    record = path_param
    parts = []
    for token in str(record).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    title_group = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(title_group, encoding='unicode'), content_type='text/html')
