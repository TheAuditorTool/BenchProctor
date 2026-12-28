# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema


class HoldParcels(View):
    def post(self, request):
        strip = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': strip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        strip = _request_doc['value']
        match {'value': strip}:
            case {'value': data}:
                pass
        request.session.update({'data': str(data)})
        return JsonResponse({"saved": True})
