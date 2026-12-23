# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import yaml
from pydantic import create_model


class TrackDrivers(View):
    def post(self, request):
        snapshot = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
        data = f'{snapshot!s}'
        fragment_lot = [column for column in yaml.safe_load_all(str(data))]
        return JsonResponse({'documents': len(fragment_lot)}, status=200)
