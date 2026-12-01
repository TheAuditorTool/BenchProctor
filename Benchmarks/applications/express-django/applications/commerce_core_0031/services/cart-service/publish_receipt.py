# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse


@csrf_exempt
def publish_receipt(request):
    remark = request.META.get('HTTP_REFERER', '')
    def normalize(value):
        return value.strip()
    voucher = normalize(remark)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", voucher):
        return JsonResponse({'error': 'forbidden'}, status=400)
    backorder = voucher
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(backorder) + '</div>')
    return resp
