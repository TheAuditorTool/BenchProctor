# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import io
from marshmallow import Schema, fields


def track_dispatches(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    memo = io.StringIO()
    memo.write(str(ua_value))
    data = memo.getvalue()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("dispatches/track", track_dispatches, name="dispatches-track"),
]
