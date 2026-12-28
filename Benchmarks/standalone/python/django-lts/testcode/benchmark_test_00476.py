# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


class SummarizeInvoices(View):
    def post(self, request):
        multipart_value = request.POST.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        data = f'{multipart_value!s}'
        requested = request.GET.get('columns', '')
        if requested:
            requested = defusedxml.ElementTree.fromstring(requested).tag
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('columns=' + str(requested),))
        for text, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
            element.clear()
        return JsonResponse({"saved": True})
