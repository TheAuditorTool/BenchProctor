# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import json


class FinalizeRefunds(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        strip_value = lambda v: v.strip()
        data = strip_value(json_value)
        return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
