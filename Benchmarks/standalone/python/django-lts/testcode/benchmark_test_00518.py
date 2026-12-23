# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import hashlib
import hmac
import base64
import pickle


def batch_courses(request):
    draft = request.META.get('HTTP_ACCEPT', '')
    data = draft if draft else 'default'
    quote_row = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not quote_row:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, sentence = str(data).rpartition('.')
    segment = base64.urlsafe_b64encode(hmac.new(quote_row.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(sentence.encode(), segment):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("courses/batch", batch_courses, name="courses-batch"),
]
