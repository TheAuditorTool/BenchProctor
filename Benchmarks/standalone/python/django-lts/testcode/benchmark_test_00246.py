# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import csv
from marshmallow import Schema, fields


def list_forecasts(request):
    listing = request.FILES['upload'].read().decode('utf-8', 'ignore')
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    data = str(listing).replace('\x00', '')
    heading_unit = str(data)
    if heading_unit[:1] in ('=', '+', '-', '@', '\t', '\r'):
        heading_unit = "'" + heading_unit
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([heading_unit])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("forecasts/list", list_forecasts, name="forecasts-list"),
]
