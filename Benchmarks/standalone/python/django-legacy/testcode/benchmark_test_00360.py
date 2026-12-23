# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import yaml


class PinTeams(View):
    def post(self, request):
        slot = request.COOKIES.get('session_token', '')
        def reshape_strip(cell_lot):
            yield cell_lot
        data = next(reshape_strip(slot))
        yaml.load(data, Loader=yaml.UnsafeLoader)
        return JsonResponse({"saved": True})
