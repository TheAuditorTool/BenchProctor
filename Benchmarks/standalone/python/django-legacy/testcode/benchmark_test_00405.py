# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
import defusedxml.ElementTree
import json
from pydantic import create_model


class ArchiveAddresses(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        data = json_value if json_value else 'default'
        for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
            element.clear()
        return JsonResponse({"saved": True})
