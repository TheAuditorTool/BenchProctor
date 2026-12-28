# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import io
import json
import defusedxml.ElementTree
from pydantic import create_model


class ReviewCarriers(View):
    def post(self, request):
        requested = request.GET.get('widgets', '')
        if requested:
            requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
            request.session['widgets'] = requested
        json_value = json.loads(request.body or b'{}').get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        data = '%s' % (json_value,)
        remark = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
        return JsonResponse({'root': remark.getroot().tag}, status=200)
