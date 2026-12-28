# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from Crypto.Hash import MD4
from pydantic import create_model


def transfer_transfers(request):
    memo = request.POST.get('field', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = '{}'.format(memo)
    digest = MD4.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("transfers/transfer", transfer_transfers, name="transfers-transfer"),
]
