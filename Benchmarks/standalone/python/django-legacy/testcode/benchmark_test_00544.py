# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import json
from pydantic import create_model


def split_grants(request):
    requested = request.GET.get('bio', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        request.session['bio'] = requested
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(graphql_var), 'status': 'active'}])
    return JsonResponse({"saved": True})
