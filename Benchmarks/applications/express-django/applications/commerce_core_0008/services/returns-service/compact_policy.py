# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse


@csrf_exempt
def compact_policy(request):
    snippet = (request.POST.getlist('tags') or [''])[0]
    strip_value = lambda v: v.strip()
    voucher = strip_value(snippet)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", voucher):
        return JsonResponse({'error': 'forbidden'}, status=400)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(voucher) + '</div>')
    return resp
