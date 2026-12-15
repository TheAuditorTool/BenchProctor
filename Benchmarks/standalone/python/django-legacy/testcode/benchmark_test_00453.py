# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from pydantic import create_model


def reconcile_timesheets(request):
    xml_value = request.body.decode('utf-8')
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    parts = str(xml_value).split(',')
    data = ' '.join(parts)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
