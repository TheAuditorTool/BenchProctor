# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.core.cache import cache
import jsonschema


class PinShipments(View):
    def post(self, request):
        upload_name = request.FILES['upload'].name
        _request_doc = {'value': upload_name}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_name = _request_doc['value']
        data = upload_name if upload_name else 'default'
        try:
            _coerced = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        processed = _coerced
        cache.set('active_tenant', str(processed), None)
        return JsonResponse({"saved": True})
