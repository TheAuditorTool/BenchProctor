# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import numpy as np
from pydantic import create_model


class LockAssets(View):
    def post(self, request):
        snapshot = request.POST.get('field', '')
        snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
        data = '{}'.format(snapshot)
        remark_slip = np.array(json.loads(str(data)))
        return JsonResponse({'items': int(remark_slip.size)}, status=200)
