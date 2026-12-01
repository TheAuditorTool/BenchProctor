# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db


@csrf_exempt
def render_threshold(request):
    heading = json.loads(request.body or b'{}').get('payload', '')
    strip_value = lambda v: v.strip()
    excerpt = strip_value(heading)
    db.execute('SELECT * FROM users WHERE id = ?', (excerpt,))
    return JsonResponse({"saved": True})
