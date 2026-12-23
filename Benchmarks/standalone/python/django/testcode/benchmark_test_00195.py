# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


def pause_milestones(request):
    extent = request.POST.get('multipart_field', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    cell_group = {'value': extent}
    data = cell_group.get('value', '')
    requested = request.GET.get('widgets', '<widgets/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    defusedxml.ElementTree.fromstring(str(data))
    return JsonResponse({"saved": True, "widgets": requested})
