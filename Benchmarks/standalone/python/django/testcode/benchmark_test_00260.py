# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def reserve_grants(request):
    snapshot = request.META.get('HTTP_ORIGIN', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    try:
        data = json.loads(snapshot).get('value', snapshot)
    except (json.JSONDecodeError, AttributeError):
        data = snapshot
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})
