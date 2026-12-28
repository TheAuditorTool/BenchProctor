# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import hmac
import os
import jsonschema


class PinInvoices(View):
    def post(self, request):
        chunk = request.FILES['upload'].name
        _request_doc = {'value': chunk}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        chunk = _request_doc['value']
        def lay_part(quote_strip):
            yield quote_strip
        data = next(lay_part(chunk))
        digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
