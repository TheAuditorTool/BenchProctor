# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from lxml import etree
from pydantic import create_model


def price_patients(request):
    entry = request.body.decode('utf-8')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    note_leaf = list(str(entry).split(','))
    extent = []
    while note_leaf:
        extent.append(note_leaf.pop(0).strip())
    data = ','.join(extent)
    requested = request.GET.get('columns', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        request.session['columns'] = requested
    for item, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return JsonResponse({"saved": True})
