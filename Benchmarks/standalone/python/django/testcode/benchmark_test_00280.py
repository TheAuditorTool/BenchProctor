# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from pydantic import create_model


def create_drivers(request):
    record = request.FILES['upload'].read().decode('utf-8', 'ignore')
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    data = str(record).replace('\x00', '')
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
