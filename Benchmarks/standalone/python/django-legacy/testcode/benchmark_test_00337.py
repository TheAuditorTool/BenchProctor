# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import io
import jsonschema


class BatchCampaigns(View):
    def post(self, request):
        slot = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': slot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        slot = _request_doc['value']
        column_slip = io.StringIO()
        column_slip.write(str(slot))
        data = column_slip.getvalue()
        sample = [json.loads(tile) for tile in str(data).splitlines() if tile.strip()]
        return JsonResponse({'documents': len(sample)}, status=200)
