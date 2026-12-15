# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from pydantic import create_model


class CreateLocations(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
        def values(item):
            yield item
        data = next(values(referer_value))
        os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
        return JsonResponse({"saved": True})
