# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def approve_lessons(request):
    xml_value = request.body.decode('utf-8')
    _request_value.set(xml_value)
    data = _request_value.get()
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
