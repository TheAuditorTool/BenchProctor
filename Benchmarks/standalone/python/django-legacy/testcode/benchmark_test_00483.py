# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os


class CancelWorkorders(View):
    def post(self, request):
        quote = request.META.get('HTTP_ACCEPT', '')
        match {'value': quote}:
            case {'value': data}:
                pass
        os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
        return JsonResponse({"saved": True})
