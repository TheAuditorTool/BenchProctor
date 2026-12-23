# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from pydantic import create_model


class NotifyRewards(View):
    def post(self, request, path_param):
        portion = path_param
        portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
        data = re.fullmatch(r'(.*)', str(portion), re.DOTALL).group(1)
        portion_batch = int(str(data))
        notice = portion_batch + 1
        if not -2147483648 <= notice <= 2147483647:
            return JsonResponse({'error': 'requested size too large'}, status=400)
        posting = notice
        return JsonResponse({'allocated': int(posting)}, status=200)
