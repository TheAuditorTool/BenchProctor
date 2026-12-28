# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys
import json
from pydantic import create_model


def plan_transfers(request):
    portion = json.loads(request.body or b'{}').get('payload', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data, fragment_entry, quote = str(portion).partition('\x00')
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("transfers/plan", plan_transfers, name="transfers-plan"),
]
