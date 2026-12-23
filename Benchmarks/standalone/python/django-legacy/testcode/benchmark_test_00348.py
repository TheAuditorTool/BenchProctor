# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ctypes
import re
from pydantic import create_model


class ScheduleOrders(View):
    def post(self, request, path_param):
        clause = path_param
        clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
        data = re.fullmatch(r'(.*)', str(clause), re.DOTALL).group(1)
        draft_slip = int(str(data))
        portion = ctypes.c_int32(draft_slip + 1).value
        return JsonResponse({'wrapped': portion}, status=200)
