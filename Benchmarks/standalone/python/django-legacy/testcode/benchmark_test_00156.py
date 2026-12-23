# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def restore_rentals(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = ' '.join(str(graphql_var).split())
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})
