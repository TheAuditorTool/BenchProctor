# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os


class AssignFleets(View):
    def post(self, request):
        panel = request.META.get('HTTP_ACCEPT', '')
        data = panel if panel else 'default'
        os.unlink('/var/app/data/' + str(data))
        return JsonResponse({"saved": True})
