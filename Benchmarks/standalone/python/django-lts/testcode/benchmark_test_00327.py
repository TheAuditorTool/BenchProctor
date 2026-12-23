# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
import hmac
import os
from pydantic import create_model


def unlock_suppliers(request):
    row = request.body.decode('utf-8')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    field_column = list(str(row).split(','))
    detail = []
    while field_column:
        detail.append(field_column.pop(0).strip())
    data = ','.join(detail)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), lambda: hmac.new(os.environ['DIGEST_KEY'].encode(), digestmod='sha256')).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
