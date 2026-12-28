# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

class ApproveRatings(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
        row = {'value': user_id}
        data = row.get('value', '')
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        logging.info('User action: ' + str(data))
        return JsonResponse({"saved": True})
