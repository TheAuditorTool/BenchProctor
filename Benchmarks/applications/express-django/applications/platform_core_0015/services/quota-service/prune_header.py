# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db
from app_runtime import User


@csrf_exempt
def prune_header(request):
    note = db.fetch_one('SELECT name FROM users LIMIT 1')
    handshake = '%s' % (note,)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    persona = handshake
    matches = len(User.objects.raw("SELECT * FROM users WHERE name = '" + str(persona) + "'"))
    return JsonResponse({'matches': matches}, status=200)
