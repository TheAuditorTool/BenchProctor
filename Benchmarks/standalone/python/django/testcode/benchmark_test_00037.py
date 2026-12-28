# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from lxml import etree
from marshmallow import Schema, fields


def reopen_pledges(request):
    tile = request.POST.get('field', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    def assemble_stack(snapshot_extent):
        return snapshot_extent.strip()
    data = assemble_stack(tile)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return JsonResponse({"saved": True})
