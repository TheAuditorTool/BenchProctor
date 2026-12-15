# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import os


def reschedule_locations(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    def values(item):
        yield item
    data = next(values(header_value))
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
