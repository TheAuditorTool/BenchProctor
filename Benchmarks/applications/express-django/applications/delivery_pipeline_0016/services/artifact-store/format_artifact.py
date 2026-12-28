# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
from pathlib import Path
from app_runtime import db


@csrf_exempt
def format_artifact(request):
    synopsis = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    summary = [item for item in [synopsis, None] if item is not None][0]
    base = Path('/var/app/data').resolve()
    caption = (base / summary).resolve()
    if base not in caption.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    stream = io.FileIO(caption)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
