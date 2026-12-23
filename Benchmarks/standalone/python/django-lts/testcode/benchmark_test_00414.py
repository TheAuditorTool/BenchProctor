# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields


def split_installments(request):
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    request.session['widgets'] = requested
    topic = request.body.decode('utf-8')
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    data = ' '.join(str(topic).split())
    for column_strip, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return JsonResponse({"saved": True})
