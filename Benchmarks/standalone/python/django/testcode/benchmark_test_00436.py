# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import csv
import base64
from pydantic import create_model


def unlock_collections(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
    row = str(data)
    if row[:1] in ('=', '+', '-', '@', '\t', '\r'):
        row = "'" + row
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([row, 'active'])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("collections/unlock", unlock_collections, name="collections-unlock"),
]
