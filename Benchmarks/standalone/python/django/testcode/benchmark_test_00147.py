# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def pin_coupons(request):
    notice = request.FILES['upload'].read().decode('utf-8', 'ignore')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    row_strip = list(str(notice).split(','))
    record = []
    while row_strip:
        record.append(row_strip.pop(0).strip())
    data = ','.join(record)
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
