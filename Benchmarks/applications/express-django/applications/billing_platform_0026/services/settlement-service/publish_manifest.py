# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse


@csrf_exempt
def publish_manifest(request):
    subtitle = request.META.get('HTTP_AUTHORIZATION', '')
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", remittance):
        return JsonResponse({'error': 'forbidden'}, status=400)
    arrears = remittance
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(arrears) + '</div>')
    return resp
