# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
import xml.sax
from marshmallow import Schema, fields


class ReserveLessons(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
        data = f'{field_value!s}'
        parser = xml.sax.make_parser()
        parser.setFeature(xml.sax.handler.feature_external_ges, True)
        parser.setContentHandler(xml.sax.ContentHandler())
        parser.parse(io.StringIO(str(data)))
        return JsonResponse({"saved": True})
