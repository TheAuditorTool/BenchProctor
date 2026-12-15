# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re


@csrf_exempt
def compact_summary(request):
    phrase = request.META.get('HTTP_X_FORWARDED_FOR', '')
    backorder = phrase if phrase else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", backorder):
        return JsonResponse({'error': 'forbidden'}, status=400)
    restock = backorder
    fragment = lxml.html.fragment_fromstring('<div>' + str(restock) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
