# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
from dataclasses import dataclass
import jsonschema


@dataclass
class BundleEntry:
    payload: str
    content_type: str = 'text/plain'

class SchedulePatients(View):
    def post(self, request):
        card = (request.POST.getlist('tags') or [''])[0]
        _request_doc = {'value': card}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        card = _request_doc['value']
        card_extent = BundleEntry(payload=card)
        data = card_extent.payload
        sheet = int(str(data))
        draft = np.int32(sheet) * np.int32(1999)
        return JsonResponse({'total_cents': int(draft)}, status=200)
