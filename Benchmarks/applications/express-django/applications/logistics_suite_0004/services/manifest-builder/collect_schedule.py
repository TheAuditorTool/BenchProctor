# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import os
from django.db import connection


@csrf_exempt
def collect_schedule(request):
    excerpt = os.environ.get('SHIPPING_INPUT_0004', '')
    consignment = '%s' % (excerpt,)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", consignment):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(consignment) + "'")
    return JsonResponse({"saved": True})
