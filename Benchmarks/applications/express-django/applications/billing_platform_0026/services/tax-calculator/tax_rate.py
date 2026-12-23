# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json
from pydantic import create_model


@csrf_exempt
def compute_tax(request):
    dunning = json.loads(request.body or b'{}').get("billing_payload", "")
    dunning = create_model('_RequestModel', value=(str | None, None))(value=dunning).value
    yaml.load(dunning, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
