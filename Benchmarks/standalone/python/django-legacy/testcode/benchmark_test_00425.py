# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib


def rank_payments(request):
    memo = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = '%s' % str(memo)
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
