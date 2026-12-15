# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


class ArchiveBadges(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
        _parser = etree.XMLParser(resolve_entities=True, no_network=False)
        etree.fromstring(str(field_value).encode(), _parser)
        return JsonResponse({"saved": True})
