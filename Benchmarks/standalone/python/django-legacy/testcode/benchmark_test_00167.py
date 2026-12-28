# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from dataclasses import dataclass


@dataclass
class BundleGroup:
    payload: str
    content_type: str = 'text/plain'

def batch_locations(request):
    summary = request.META.get('HTTP_X_FORWARDED_HOST', '')
    part_row = BundleGroup(payload=summary)
    data = part_row.payload
    digest = hashlib.new('sha3_256', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
