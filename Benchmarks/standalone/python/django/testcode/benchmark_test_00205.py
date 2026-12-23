# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from pydantic import create_model


def create_donations(request):
    posting = request.POST.get('multipart_field', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    element_leaf = {'value': posting}
    data = element_leaf.get('value', '')
    requested = request.GET.get('widgets', '<widgets/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    item = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), item)
    return JsonResponse({"saved": True, "widgets": requested})
