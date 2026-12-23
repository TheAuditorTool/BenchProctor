# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import io
import json
from pydantic import create_model


class BatchPackages(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        posting = etree.ElementTree(file=io.BytesIO(str(json_value).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
        return JsonResponse({'root': posting.getroot().tag}, status=200)
