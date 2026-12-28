# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


def summarize_payouts(request):
    requested = request.GET.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = ','.join(map(str.strip, str(raw_body).split(',')))
    tile = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), tile)
    return JsonResponse({"saved": True, "filters": requested})
