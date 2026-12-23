# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
import xml.sax
import json
from pydantic import create_model


class PrioritizeRentals(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        derive_batch = lambda quote: quote.strip()
        data = derive_batch(json_value)
        parser = xml.sax.make_parser()
        parser.setFeature(xml.sax.handler.feature_external_ges, True)
        parser.setContentHandler(xml.sax.ContentHandler())
        parser.parse(io.StringIO(str(data)))
        return JsonResponse({"saved": True})
