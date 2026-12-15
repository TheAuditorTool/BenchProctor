# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import json
from pydantic import create_model
from pathlib import Path


@csrf_exempt
def build_manifest(request):
    caption = json.loads(request.body or b'{}').get("media_payload", "")
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", caption):
        return JsonResponse({'error': 'forbidden'}, status=400)
    rendition = caption
    Path('/var/app/data/' + str(rendition)).write_text('data')
    return JsonResponse({"saved": True})
