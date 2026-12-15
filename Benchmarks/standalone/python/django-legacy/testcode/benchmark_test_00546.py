# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hmac
import os
from pydantic import create_model


def review_carts(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = str(referer_value).replace('\x00', '')
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
