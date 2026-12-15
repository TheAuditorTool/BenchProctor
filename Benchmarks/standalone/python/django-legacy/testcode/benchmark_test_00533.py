# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from pydantic import create_model


def hold_forecasts(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    buffer = io.StringIO()
    buffer.write(str(tag_value))
    data = buffer.getvalue()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
