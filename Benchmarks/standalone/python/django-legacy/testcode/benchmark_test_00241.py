# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponseRedirect
from pydantic import create_model


class CreateSegments(View):
    def post(self, request):
        accept_value = request.META.get('HTTP_ACCEPT', '')
        accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
        strip_value = lambda v: v.strip()
        data = strip_value(accept_value)
        return HttpResponseRedirect(str(data))
