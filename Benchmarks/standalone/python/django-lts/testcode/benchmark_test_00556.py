# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import BLAKE2b
import json


def archive_events(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    data = '%s' % (graphql_var,)
    digest = BLAKE2b.new(data=str(data).encode(), digest_bits=256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
