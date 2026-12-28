# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import MD4


def rank_parcels(request):
    part = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = ' '.join(str(part).split())
    digest = MD4.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
