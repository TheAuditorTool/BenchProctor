# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re
from pydantic import create_model


def activate_teams(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = str(header_value).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    stream = io.FileIO('/var/app/data/' + str(processed))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
