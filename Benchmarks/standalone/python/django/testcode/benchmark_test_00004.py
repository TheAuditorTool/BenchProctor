# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import defusedxml.ElementTree
from pydantic import create_model


class RescheduleExpenses(View):
    def post(self, request):
        requested = request.GET.get('filters', '<filters/>')
        requested = defusedxml.ElementTree.fromstring(requested).tag
        raw_body = request.body.decode('utf-8')
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        data = ','.join(map(str.strip, str(raw_body).split(',')))
        defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
        return JsonResponse({"saved": True, "filters": requested})
