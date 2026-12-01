# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def render_window(request):
    citation = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    reader = make_reader(citation)
    snippet = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", snippet):
        return JsonResponse({'error': 'forbidden'}, status=400)
    caption = snippet
    db.execute("SELECT * FROM users WHERE id = '" + str(caption) + "'")
    return JsonResponse({"saved": True})
