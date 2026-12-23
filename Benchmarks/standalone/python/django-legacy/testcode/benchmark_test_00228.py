# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import csv
import json
from pydantic import create_model


def rate_clinics(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = ' '.join(str(graphql_var).split())
    outline = str(data)
    if outline[:1] in ('=', '+', '-', '@', '\t', '\r'):
        outline = "'" + outline
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([outline])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("clinics/rate", rate_clinics, name="clinics-rate"),
]
