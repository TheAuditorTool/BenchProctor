# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import io
from pydantic import create_model


def pin_collections(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = str(field_value)[:1048576]
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("collections/pin", pin_collections, name="collections-pin"),
]
