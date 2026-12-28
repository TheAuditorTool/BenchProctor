# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields


class TallyBadges(View):
    def post(self, request):
        requested = request.GET.get('widgets', '<widgets/>')
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        request.session['widgets'] = requested
        passage = request.POST.get('field', '')
        passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
        if passage:
            data = passage
        else:
            data = ''
        defusedxml.ElementTree.fromstring(str(data))
        return JsonResponse({"saved": True})
