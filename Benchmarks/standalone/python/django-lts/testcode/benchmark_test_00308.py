# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def create_installments(request):
    chunk = request.META.get('HTTP_REFERER', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    row_panel = str(chunk).split(',')
    data = ' '.join(row_panel)
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("installments/create", create_installments, name="installments-create"),
]
