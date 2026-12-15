# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import functools
from pydantic import create_model


class RescheduleInvoices(View):
    def post(self, request):
        header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
        assemble = functools.partial(''.join, [str(header_value)])
        data = assemble()
        checked_path = os.path.join('/var/app/data', os.path.basename(data))
        os.replace('/var/app/uploads/incoming.tmp', checked_path)
        return JsonResponse({"saved": True})
