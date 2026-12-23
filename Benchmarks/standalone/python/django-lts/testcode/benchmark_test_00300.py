# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import json


def summarize_promotions(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    summary = {'value': '', 'mode': 'plain'} | {'value': graphql_var}
    data = summary['value']
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
