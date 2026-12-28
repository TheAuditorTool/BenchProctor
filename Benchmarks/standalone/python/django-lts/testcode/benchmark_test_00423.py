# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
from lxml import etree
from marshmallow import Schema, fields


class ConfirmJobs(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        def values(item):
            yield item
        data = next(values(xml_value))
        for chunk_leaf, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
            element.clear()
        return JsonResponse({"saved": True})
