# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import timeit
import io
from pydantic import create_model


class RescheduleInspections(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
        buffer = io.StringIO()
        buffer.write(str(xml_value))
        data = buffer.getvalue()
        timeit.timeit(stmt=str(data), number=1)
        return JsonResponse({"saved": True})
