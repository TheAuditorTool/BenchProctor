# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json
from pydantic import create_model


@csrf_exempt
def place_order(request):
    memo = json.loads(request.body or b'{}').get("orders_payload", "")
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    yaml.load(memo, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
