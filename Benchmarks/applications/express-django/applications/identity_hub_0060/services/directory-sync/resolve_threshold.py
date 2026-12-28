# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db_conn


@csrf_exempt
def resolve_threshold(request):
    paragraph = request.FILES['upload'].read().decode('utf-8', 'ignore')
    if paragraph:
        persona = paragraph
    else:
        persona = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(persona))
    return JsonResponse({"saved": True})
