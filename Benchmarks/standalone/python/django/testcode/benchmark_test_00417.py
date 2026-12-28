# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import MD4
import json


def reconcile_facilities(request):
    topic = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    content_line = 'json' if str(topic).lstrip().startswith('{') else 'text'
    match content_line:
        case 'json':
            data = str(topic).strip()
        case _:
            data = str(topic)
    digest = MD4.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
