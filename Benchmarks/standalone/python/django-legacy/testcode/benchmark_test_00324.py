# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class PublishBids(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        match {'value': raw_body}:
            case {'value': data}:
                pass
        request.session.update({'data': str(data)})
        return JsonResponse({"saved": True})
