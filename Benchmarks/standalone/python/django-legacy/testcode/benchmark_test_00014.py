# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema


class ReassignProposals(View):
    def post(self, request):
        heading = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': heading}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        heading = _request_doc['value']
        match {'value': heading}:
            case {'value': data}:
                pass
        try:
            jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
        except jsonschema.ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        request.session.update({'data': str(data)})
        return JsonResponse({"saved": True})
