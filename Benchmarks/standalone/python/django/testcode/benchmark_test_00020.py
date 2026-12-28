# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib


def transfer_appointments(request):
    listing = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = ','.join(map(str.strip, str(listing).split(',')))
    digest = hashlib.new('sha256', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
