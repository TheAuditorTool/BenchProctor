# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
import json


def reassign_agreements(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    data = graphql_var if graphql_var else 'default'
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
