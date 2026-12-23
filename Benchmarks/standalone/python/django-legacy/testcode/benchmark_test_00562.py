# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import jsonschema


class ReviewPromotions(View):
    def post(self, request):
        piece = request.META.get('HTTP_X_FORWARDED_HOST', '')
        _request_doc = {'value': piece}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        piece = _request_doc['value']
        part_panel = str(piece).split(',')
        data = ' '.join(part_panel)
        column = json.loads(str(data))
        portion = column.get('plan', 'basic')
        return JsonResponse({'plan': str(portion)}, status=200)
