# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import csv
import re
import json
from pydantic import create_model


def reserve_accounts(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = str(graphql_var)[:1048576]
    requested = request.GET.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['theme'] = requested
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("accounts/reserve", reserve_accounts, name="accounts-reserve"),
]
