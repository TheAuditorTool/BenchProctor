# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
from django.template import Template, Context
import re


@csrf_exempt
def load_index(request):
    transcript = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    strip_value = lambda v: v.strip()
    backorder = strip_value(transcript)
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    voucher = backorder
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(voucher)}))
    return HttpResponse(page)
