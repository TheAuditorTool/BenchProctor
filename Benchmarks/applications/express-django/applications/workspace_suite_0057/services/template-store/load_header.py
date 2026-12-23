# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re
from pydantic import create_model


@csrf_exempt
def load_header(request):
    note = request.META.get('HTTP_REFERER', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    summary = f'{note!s}'
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", summary):
        return JsonResponse({'error': 'forbidden'}, status=400)
    stream = io.FileIO('/var/app/data/' + str(summary))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
