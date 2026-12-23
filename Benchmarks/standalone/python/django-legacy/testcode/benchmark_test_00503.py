# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


def price_articles(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = '%s' % str(multipart_value)
    requested = request.GET.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    request.session['filters'] = requested
    for slot, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return JsonResponse({"saved": True})
