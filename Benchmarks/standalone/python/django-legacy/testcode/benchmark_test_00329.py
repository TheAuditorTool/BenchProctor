# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import io
import functools
from pydantic import create_model


def hold_stores(request):
    outline = request.FILES['upload'].read().decode('utf-8', 'ignore')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    cell_unit = functools.partial(''.join, [str(outline)])
    data = cell_unit()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("stores/hold", hold_stores, name="stores-hold"),
]
