# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from pydantic import create_model
import contextvars


layout_piece: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def publish_teams(request):
    topic = request.META.get('HTTP_REFERER', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    layout_piece.set(topic)
    data = layout_piece.get()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
