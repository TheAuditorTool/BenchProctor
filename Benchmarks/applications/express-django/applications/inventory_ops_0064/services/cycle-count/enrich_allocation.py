# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import os
import re
from app_runtime import db


@csrf_exempt
def enrich_allocation(request):
    caption = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    restock = json.loads(caption).get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(restock)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(restock))
    return JsonResponse({"saved": True})
