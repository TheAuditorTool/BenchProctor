# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


def close_prices(request):
    requested = request.GET.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        request.session['filters'] = requested
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    panel = {'value': multipart_value}
    data = panel.get('value', '')
    for quote_card, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return JsonResponse({"saved": True})
