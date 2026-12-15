# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from pydantic import create_model
from app_runtime import db_conn


def estimate_accounts(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    if nested_value:
        data = nested_value
    else:
        data = ''
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})


urlpatterns = [
    path("accounts/estimate", estimate_accounts, name="accounts-estimate"),
]
