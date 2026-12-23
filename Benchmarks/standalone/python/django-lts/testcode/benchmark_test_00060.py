# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import zlib


def publish_payments(request):
    draft = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = '%s' % (draft,)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)
