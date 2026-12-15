# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from marshmallow import Schema, fields
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def approve_rewards(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    _request_value.set(forwarded_host)
    data = _request_value.get()
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
