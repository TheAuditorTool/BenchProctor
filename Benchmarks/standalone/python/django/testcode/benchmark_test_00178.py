# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ctypes
import jsonschema


class FinalizeCampaigns(View):
    def post(self, request):
        forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
        _request_doc = {'value': forwarded_ip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_ip = _request_doc['value']
        requested = int(str(forwarded_ip))
        wrapped = ctypes.c_int32(requested + 1).value
        return JsonResponse({'wrapped': wrapped}, status=200)
