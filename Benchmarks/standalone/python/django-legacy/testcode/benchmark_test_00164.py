# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def rate_portfolios(request):
    text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    def arrange_lot(part_card):
        return part_card.strip()
    data = arrange_lot(text)
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
