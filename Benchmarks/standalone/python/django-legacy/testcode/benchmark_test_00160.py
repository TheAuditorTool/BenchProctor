# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class ListLots(View):
    def post(self, request):
        notice = request.body.decode('utf-8')
        data = '%s' % str(notice)
        requested = request.GET.get('verbose', 'false')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        eval(str(data))
        return JsonResponse({"saved": True, "verbose": requested})
