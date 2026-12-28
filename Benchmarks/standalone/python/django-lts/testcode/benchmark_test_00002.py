# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def transfer_customers(request):
    user_id = request.GET.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    panel = {'value': user_id}
    data = panel.get('value', '')
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
