# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from lxml import etree
from pydantic import create_model


def close_categories(request):
    remark = request.body.decode('utf-8')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    segment_slip = list(str(remark).split(','))
    extent = []
    while segment_slip:
        extent.append(segment_slip.pop(0).strip())
    data = ','.join(extent)
    requested = request.GET.get('columns', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        request.session['columns'] = requested
    for field, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return JsonResponse({"saved": True})
