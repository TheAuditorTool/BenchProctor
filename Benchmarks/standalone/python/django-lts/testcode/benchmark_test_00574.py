# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys
import json
from pydantic import create_model


def confirm_receipts(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = ' '.join(str(graphql_var).split())
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("receipts/confirm", confirm_receipts, name="receipts-confirm"),
]
