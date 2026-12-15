# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class ResumeFleets(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        data = '%s' % (raw_body,)
        _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        processed = _coerced
        exec(str(processed))
        return JsonResponse({"saved": True})
