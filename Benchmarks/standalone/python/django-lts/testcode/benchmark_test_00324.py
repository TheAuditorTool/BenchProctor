# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import jsonschema


class ResumeInvoices(View):
    def post(self, request):
        subject = request.FILES['upload'].name
        _request_doc = {'value': subject}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        subject = _request_doc['value']
        def deliver_extent(notice_slip):
            yield notice_slip
        data = next(deliver_extent(subject))
        digest = hashlib.md5(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
