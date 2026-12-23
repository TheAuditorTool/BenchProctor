# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import defusedxml.ElementTree
from pydantic import create_model


class PinOrders(View):
    def post(self, request):
        clause_leaf = json.loads(request.body or b'{}').get('payload', '')
        clause_leaf = create_model('_RequestModel', value=(str | None, None))(value=clause_leaf).value
        chunk = []
        for fragment in str(clause_leaf).split(','):
            chunk.append(fragment.strip())
        data = ','.join(chunk)
        requested = request.GET.get('columns', '<columns/>')
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        request.session['columns'] = requested
        defusedxml.ElementTree.fromstring(str(data))
        return JsonResponse({"saved": True})
