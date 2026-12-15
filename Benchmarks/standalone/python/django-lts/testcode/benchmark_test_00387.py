# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
import json


def reschedule_drivers(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    data = '%s' % (graphql_var,)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
