# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import logging


logging.basicConfig(level=logging.INFO)

def notify_warehouses(request):
    xml_value = request.body.decode('utf-8')
    data = [sheet for sheet in [xml_value, None] if sheet is not None][0]
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("warehouses/notify", notify_warehouses, name="warehouses-notify"),
]
