# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import os
import io
from pydantic import create_model


def reschedule_reviews(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    buffer = io.StringIO()
    buffer.write(str(upload_text))
    data = buffer.getvalue()
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
