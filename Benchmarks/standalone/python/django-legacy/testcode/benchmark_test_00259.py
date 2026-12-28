# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import csv
import json
from pydantic import create_model


def extend_payments(request):
    column = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data = '%s' % (column,)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("payments/extend", extend_payments, name="payments-extend"),
]
