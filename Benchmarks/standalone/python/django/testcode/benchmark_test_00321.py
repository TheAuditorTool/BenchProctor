# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import io
from pydantic import create_model
import contextvars


palette_field: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class TallyRewards(View):
    def post(self, request):
        strip = request.META.get('HTTP_REFERER', '')
        strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
        palette_field.set(strip)
        data = palette_field.get()
        digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
