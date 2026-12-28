# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import zlib
import json


def reassign_enrollments(request):
    notice = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    data = '%s' % (notice,)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)
