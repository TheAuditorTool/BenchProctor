# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db_conn


@csrf_exempt
def archive_bundle(request):
    passage = request.POST.get('field', '')
    persona = passage if passage else 'default'
    db_conn.execute('SELECT * FROM users WHERE id = ?', (persona,))
    return JsonResponse({"saved": True})
