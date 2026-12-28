# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
import jsonschema


class EstimatePackages(View):
    def post(self, request):
        item = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': item}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        item = _request_doc['value']
        card_sheet = io.StringIO()
        card_sheet.write(str(item))
        data = card_sheet.getvalue()
        requested = request.GET.get('threshold', '')
        if requested:
            try:
                requested = float(requested)
            except (TypeError, ValueError):
                return JsonResponse({'error': 'invalid number'}, status=400)
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        request.session['data'] = str(data)
        return JsonResponse({"saved": True, "threshold": requested})
