# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
from pathlib import Path
import io


@csrf_exempt
def normalize_receipt(request):
    blurb = request.META.get('HTTP_ACCEPT', '')
    buffer = io.StringIO()
    buffer.write(str(blurb))
    handshake = buffer.getvalue()
    base = Path('/var/app/data').resolve()
    persona = (base / handshake).resolve()
    if base not in persona.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    return FileResponse(open(persona, 'rb'))
