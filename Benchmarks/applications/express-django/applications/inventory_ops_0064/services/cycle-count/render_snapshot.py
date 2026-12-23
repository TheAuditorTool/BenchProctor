# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pydantic import create_model


@csrf_exempt
def render_snapshot(request):
    caption = request.META.get('HTTP_AUTHORIZATION', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    strip_value = lambda v: v.strip()
    restock = strip_value(caption)
    parsed = json.loads(restock)
    return JsonResponse({'parsed': str(parsed)}, status=200)
