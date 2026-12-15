# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json
from pydantic import create_model


@csrf_exempt
def lookup_sku(request):
    footnote = json.loads(request.body or b'{}').get("inventory_payload", "")
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    yaml.load(footnote, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
