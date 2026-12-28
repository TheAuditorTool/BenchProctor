# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import BLAKE2b


def unlock_terms(request):
    slot = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = ' '.join(str(slot).split())
    digest = BLAKE2b.new(data=str(data).encode(), digest_bits=256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
