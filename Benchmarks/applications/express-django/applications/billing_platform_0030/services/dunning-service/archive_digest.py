# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
import re


@csrf_exempt
def archive_digest(request):
    snippet = request.META.get('HTTP_REFERER', '')
    arrears, _sep, _rest = str(snippet).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(arrears)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    remittance = arrears
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(remittance) + '</div>')
    return resp
