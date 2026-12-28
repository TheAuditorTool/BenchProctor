# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from pydantic import create_model


def estimate_trainings(request):
    strip = request.FILES['upload'].read().decode('utf-8', 'ignore')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = str(strip).replace('\x00', '')
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
