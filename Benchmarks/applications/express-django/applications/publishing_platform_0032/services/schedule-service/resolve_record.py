# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import io
from django.http import StreamingHttpResponse
from pathlib import Path
from pydantic import create_model


@csrf_exempt
def resolve_record(request, path_param):
    subject = request.path.split('/')[-1]
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    byline = unquote(subject)
    base = Path('/var/app/data').resolve()
    candidate = (base / byline).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    addendum = str(candidate)
    stream = io.FileIO(addendum)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
