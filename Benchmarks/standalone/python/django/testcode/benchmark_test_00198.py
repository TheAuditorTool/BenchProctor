# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema


class BatchForecasts(View):
    def post(self, request):
        block = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        _request_doc = {'value': block}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        block = _request_doc['value']
        data = '{}'.format(block)
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        request.session.update({'data': str(data)})
        return JsonResponse({"saved": True})
