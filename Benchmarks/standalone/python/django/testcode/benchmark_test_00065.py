# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import io
from pydantic import create_model


class SettleDevices(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        kind = 'json' if str(tag_value).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(tag_value).strip()
            case _:
                data = str(tag_value)
        digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
