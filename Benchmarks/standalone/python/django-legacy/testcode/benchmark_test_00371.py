# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponseRedirect
from marshmallow import Schema, fields
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class CancelPledges(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
        _request_value.set(auth_header)
        data = _request_value.get()
        destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        processed = destinations.get(str(data), '/')
        return HttpResponseRedirect(str(processed))
