# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
import jsonschema


class ArchiveReceipts(View):
    def post(self, request):
        subject = request.POST.get('multipart_field', '')
        _request_doc = {'value': subject}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        subject = _request_doc['value']
        requests.post(str(subject), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
        return JsonResponse({"saved": True})
