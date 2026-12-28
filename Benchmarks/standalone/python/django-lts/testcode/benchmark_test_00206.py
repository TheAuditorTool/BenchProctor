# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from Crypto.Hash import SHA3_256
from pydantic import create_model


def cancel_dispatches(request):
    memo = request.GET.get('id', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = [quote_row for quote_row in [memo, None] if quote_row is not None][0]
    digest = SHA3_256.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("dispatches/cancel", cancel_dispatches, name="dispatches-cancel"),
]
