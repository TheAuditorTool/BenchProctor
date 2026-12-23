# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import io
import defusedxml.ElementTree
from pydantic import create_model


def plan_purchases(request):
    requested = request.GET.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    request.session['filters'] = requested
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = ' '.join(str(raw_body).split())
    panel = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return JsonResponse({'root': panel.getroot().tag}, status=200)
