# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import os
from pydantic import create_model


def close_departments(request):
    detail = request.body.decode('utf-8')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    data = str(detail).replace('\x00', '')
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
