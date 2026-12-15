# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import json
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def lock_returns(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    _request_value.set(nested_value)
    data = _request_value.get()
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
