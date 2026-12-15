# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from pydantic import create_model


class TrackDrivers(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        data = ' '.join(str(field_value).split())
        parsed = json.loads(data)
        return JsonResponse({'parsed': str(parsed)}, status=200)
