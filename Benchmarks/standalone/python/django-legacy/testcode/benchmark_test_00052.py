# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import json
import re
from pydantic import create_model


def reassign_units(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = re.fullmatch(r'(.*)', str(graphql_var), re.DOTALL).group(1)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
