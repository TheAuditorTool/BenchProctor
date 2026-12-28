# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib


def split_memberships(request):
    sample_column = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = ','.join(map(str.strip, str(sample_column).split(',')))
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
