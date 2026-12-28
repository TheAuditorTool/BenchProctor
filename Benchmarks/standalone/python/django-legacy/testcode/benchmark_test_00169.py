# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields


def approve_suppliers(request):
    requested = request.GET.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    slot = request.body.decode('utf-8')
    slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
    data = '%s' % str(slot)
    outline_leaf = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), outline_leaf)
    return JsonResponse({"saved": True, "filters": requested})
