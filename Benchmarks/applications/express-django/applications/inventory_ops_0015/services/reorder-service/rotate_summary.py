# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
import re


@csrf_exempt
def rotate_summary(request):
    snippet = request.META.get('HTTP_X_FORWARDED_FOR', '')
    backorder = snippet if snippet else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(backorder) + '</div>')
    return resp
