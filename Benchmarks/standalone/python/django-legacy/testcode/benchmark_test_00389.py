# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from pydantic import create_model


class EstimateTrainings(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
        data = '%s' % str(origin_value)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        with open('output.csv', 'a') as fh:
            fh.write(str(processed) + ',data\n')
        return JsonResponse({"saved": True})
