# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.utils.safestring import mark_safe
from django.http import HttpResponse


class RestoreReturns(View):
    def post(self, request):
        accept_value = request.META.get('HTTP_ACCEPT', '')
        if accept_value:
            data = accept_value
        else:
            data = ''
        return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
