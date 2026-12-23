# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
from pathlib import Path
import json
from pydantic import create_model


@csrf_exempt
def register_environment(request):
    phrase = json.loads(request.body or b'{}').get("delivery_payload", "")
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    base = Path('/var/app/data').resolve()
    excerpt = (base / phrase).resolve()
    if base not in excerpt.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    return FileResponse(open(excerpt, 'rb'))
