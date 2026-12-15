# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import logging
import json
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def pin_purchases(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': json_value}
    data = options['value']
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("purchases/pin", pin_purchases, name="purchases-pin"),
]
