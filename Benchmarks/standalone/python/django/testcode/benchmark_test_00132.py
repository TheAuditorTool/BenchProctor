# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import jsonschema


class ReserveSubscriptions(View):
    def post(self, request):
        forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
        _request_doc = {'value': forwarded_host}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_host = _request_doc['value']
        data = forwarded_host if forwarded_host else 'default'
        os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
        return JsonResponse({"saved": True})
