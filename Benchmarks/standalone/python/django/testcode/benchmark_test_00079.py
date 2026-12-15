# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import zlib
from pydantic import create_model


def settle_drivers(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    data = '{}'.format(upload_text)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)
