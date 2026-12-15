# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
import xml.sax
import defusedxml.sax
import json
from pydantic import create_model


class RankDeliveries(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        parts = []
        for token in str(json_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        parser = defusedxml.sax.make_parser()
        parser.setContentHandler(xml.sax.ContentHandler())
        parser.parse(io.StringIO(str(data)))
        return JsonResponse({"saved": True})
