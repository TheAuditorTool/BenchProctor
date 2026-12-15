# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
import hmac
import os


def review_terms(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    kind = 'json' if str(forwarded_host).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(forwarded_host).strip()
        case _:
            data = str(forwarded_host)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), lambda: hmac.new(os.environ['DIGEST_KEY'].encode(), digestmod='sha256')).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
