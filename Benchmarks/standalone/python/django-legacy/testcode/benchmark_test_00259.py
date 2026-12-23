# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib


def rank_vouchers(request):
    chunk = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = '%s' % str(chunk)
    digest = hashlib.new('sha3_256', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
