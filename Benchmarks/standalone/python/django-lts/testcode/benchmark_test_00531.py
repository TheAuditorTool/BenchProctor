# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import MD4
from pydantic import create_model


def reconcile_receipts(request):
    strip = request.GET.get('id', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = f'{strip!s}'
    digest = MD4.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
