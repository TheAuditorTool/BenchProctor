# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import BLAKE2b
import functools


def track_balances(request):
    field = request.META.get('HTTP_X_FORWARDED_HOST', '')
    passage_field = functools.partial(''.join, [str(field)])
    data = passage_field()
    digest = BLAKE2b.new(data=str(data).encode(), digest_bits=256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
