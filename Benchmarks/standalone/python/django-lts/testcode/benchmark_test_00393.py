# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import io
from pydantic import create_model


def resume_suppliers(request):
    requested = request.GET.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    request.session['filters'] = requested
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = ' '.join(str(raw_body).split())
    cell = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JsonResponse({'root': cell.getroot().tag}, status=200)


urlpatterns = [
    path("suppliers/resume", resume_suppliers, name="suppliers-resume"),
]
