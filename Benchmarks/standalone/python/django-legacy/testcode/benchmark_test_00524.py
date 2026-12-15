# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys


class RateTransfers(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        data = ' '.join(str(tag_value).split())
        print('user action: ' + str(data), file=sys.stderr)
        return JsonResponse({"saved": True})
