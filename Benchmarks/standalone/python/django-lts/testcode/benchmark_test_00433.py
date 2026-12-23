# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields
from app_runtime import db


class PriceProjects(View):
    def post(self, request):
        requested = request.GET.get('columns', '<columns/>')
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
        cell = request.POST.get('field', '')
        cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
        data = '%s' % str(cell)
        defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
        return JsonResponse({"saved": True})
