# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json


@csrf_exempt
def render_profile(request):
    remark = request.body.decode('utf-8')
    try:
        restock = json.loads(remark).get('value', remark)
    except (json.JSONDecodeError, AttributeError):
        restock = remark
    yaml.load(restock, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
