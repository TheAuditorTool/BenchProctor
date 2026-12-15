# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponseRedirect
import functools
import jsonschema


class NotifyPayments(View):
    def post(self, request):
        host_value = request.META.get('HTTP_HOST', '')
        _request_doc = {'value': host_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        host_value = _request_doc['value']
        assemble = functools.partial(''.join, [str(host_value)])
        data = assemble()
        return HttpResponseRedirect(str(data))
