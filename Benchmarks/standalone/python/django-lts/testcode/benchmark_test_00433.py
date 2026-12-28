# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from Crypto.Hash import MD4
from pydantic import create_model


def unlock_accounts(request):
    chunk = request.GET.get('id', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = [sheet_record for sheet_record in [chunk, None] if sheet_record is not None][0]
    digest = MD4.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("accounts/unlock", unlock_accounts, name="accounts-unlock"),
]
