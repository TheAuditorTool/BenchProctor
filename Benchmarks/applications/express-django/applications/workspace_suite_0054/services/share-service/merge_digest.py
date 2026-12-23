# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re
from app_runtime import db


@csrf_exempt
def merge_digest(request):
    blurb = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    wording, _sep, _rest = str(blurb).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", wording):
        return JsonResponse({'error': 'forbidden'}, status=400)
    stream = io.FileIO('/var/app/data/' + str(wording))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
