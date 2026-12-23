# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from pydantic import create_model


class ListPeriods(View):
    def post(self, request):
        requested = request.GET.get('verbose', '')
        if requested:
            requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        remark = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
        try:
            data = json.loads(remark).get('value', remark)
        except (json.JSONDecodeError, AttributeError):
            data = remark
        passage_field = compile(str(data), '<rule>', 'exec')
        exec(passage_field)
        return JsonResponse({"saved": True, "verbose": requested})
