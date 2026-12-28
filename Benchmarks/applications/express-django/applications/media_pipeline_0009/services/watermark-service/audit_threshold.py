# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import io
from app_runtime import db


@csrf_exempt
def audit_threshold(request):
    tagline = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    buffer = io.StringIO()
    buffer.write(str(tagline))
    rendition = buffer.getvalue()
    parsed = yaml.safe_load(rendition)
    return JsonResponse({'parsed': str(parsed)}, status=200)
