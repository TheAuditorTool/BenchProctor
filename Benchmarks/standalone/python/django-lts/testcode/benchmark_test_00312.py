# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import io
import defusedxml.ElementTree
from pydantic import create_model


def summarize_departments(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    def values(item):
        yield item
    data = next(values(multipart_value))
    requested = request.GET.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        request.session['filters'] = requested
    posting = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JsonResponse({'root': posting.getroot().tag}, status=200)


urlpatterns = [
    path("departments/summarize", summarize_departments, name="departments-summarize"),
]
