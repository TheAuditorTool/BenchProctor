# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
from pathlib import Path
from pydantic import create_model


@csrf_exempt
def compact_config(request):
    phrase = request.META.get('HTTP_USER_AGENT', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    def normalize(value):
        return value.strip()
    montage = normalize(phrase)
    base = Path('/var/app/data').resolve()
    rendition = (base / montage).resolve()
    if base not in rendition.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    return FileResponse(open(rendition, 'rb'))
