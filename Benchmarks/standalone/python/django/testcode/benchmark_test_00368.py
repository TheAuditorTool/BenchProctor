# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from pydantic import create_model


def settle_addresses(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    if upload_text:
        data = upload_text
    else:
        data = ''
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
