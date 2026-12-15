# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import json


def track_registrations(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    kind = 'json' if str(graphql_var).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(graphql_var).strip()
        case _:
            data = str(graphql_var)
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
