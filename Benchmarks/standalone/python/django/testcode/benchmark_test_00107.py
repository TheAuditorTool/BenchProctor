# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re


def close_agreements(request):
    piece = request.GET.get('id', '')
    data = bytes.fromhex(piece).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    summary_batch = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(summary_batch, content_type='application/octet-stream')
