# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
import functools
from pydantic import create_model


def unlock_collections(request):
    part = request.FILES['upload'].read().decode('utf-8', 'ignore')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    outline_leaf = functools.partial(''.join, [str(part)])
    data = outline_leaf()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
