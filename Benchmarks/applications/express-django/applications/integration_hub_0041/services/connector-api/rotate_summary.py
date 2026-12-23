# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import json
import re
from pydantic import create_model


@csrf_exempt
def rotate_summary(request):
    synopsis = json.loads(request.body or b'{}').get('payload', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    handshake = f'{synopsis!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    stream = io.FileIO('/var/app/data/' + str(handshake))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
