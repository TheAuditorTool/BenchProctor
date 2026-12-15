# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.shortcuts import redirect
from marshmallow import Schema, fields
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class SuspendPurchases(View):
    def post(self, request):
        header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        header_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': header_value})['value']
        _request_value.set(header_value)
        data = _request_value.get()
        return redirect(str(data))
