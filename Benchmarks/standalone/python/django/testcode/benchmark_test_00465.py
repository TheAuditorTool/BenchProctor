# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
import hmac
import os


def summarize_donations(request):
    excerpt = request.META.get('HTTP_X_FORWARDED_HOST', '')
    def extend_entry(card_column):
        yield card_column
    data = next(extend_entry(excerpt))
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), lambda: hmac.new(os.environ['DIGEST_KEY'].encode(), digestmod='sha256')).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
