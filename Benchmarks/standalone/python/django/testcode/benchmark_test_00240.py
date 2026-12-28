# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import csv
import json
from pydantic import create_model


def approve_orders(request):
    block = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(block), 'active'])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("orders/approve", approve_orders, name="orders-approve"),
]
