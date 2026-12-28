# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


class PriceFulfillments(View):
    def post(self, request):
        requested = request.GET.get('columns', '')
        if requested:
            requested = defusedxml.ElementTree.fromstring(requested).tag
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
        multipart_value = request.POST.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        data = str(multipart_value).replace('\x00', '')
        for title, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
            element.clear()
        return JsonResponse({"saved": True})
