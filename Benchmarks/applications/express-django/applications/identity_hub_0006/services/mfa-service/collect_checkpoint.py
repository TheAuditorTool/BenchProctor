# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
from pathlib import Path
from pydantic import create_model


@csrf_exempt
def collect_checkpoint(request):
    excerpt = request.COOKIES.get('session_token', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    kind = 'json' if str(excerpt).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            persona = str(excerpt).strip()
        case _:
            persona = str(excerpt)
    base = Path('/var/app/data').resolve()
    candidate = (base / persona).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    wording = str(candidate)
    stream = io.FileIO(wording)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
