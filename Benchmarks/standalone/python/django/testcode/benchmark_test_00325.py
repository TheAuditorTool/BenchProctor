# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io


def cancel_fulfillments(request):
    passage = request.META.get('HTTP_X_FORWARDED_HOST', '')
    def resolve_slip(sheet_line):
        yield sheet_line
    data = next(resolve_slip(passage))
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
