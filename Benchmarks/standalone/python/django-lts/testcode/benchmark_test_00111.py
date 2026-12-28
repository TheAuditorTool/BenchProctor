# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import zlib
from pydantic import create_model


def hold_refunds(request):
    chunk = request.META.get('HTTP_REFERER', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = '%s' % str(chunk)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("refunds/hold", hold_refunds, name="refunds-hold"),
]
