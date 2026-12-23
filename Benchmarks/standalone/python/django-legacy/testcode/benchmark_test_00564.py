# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import jsonschema


class ExtendPrescriptions(View):
    def post(self, request):
        column = request.META.get('HTTP_X_FORWARDED_HOST', '')
        _request_doc = {'value': column}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        column = _request_doc['value']
        data = column if column else 'default'
        title_lot = json.loads(str(data)).get('profile')
        if title_lot is None:
            return JsonResponse({'error': 'no profile'}, status=400)
        name = title_lot['display_name'].strip()
        return JsonResponse({'name': name}, status=200)
