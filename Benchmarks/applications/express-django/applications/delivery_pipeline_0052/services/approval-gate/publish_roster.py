# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, redis_client


@csrf_exempt
def publish_roster(request):
    synopsis = redis_client.get('user_data')
    citation = ' '.join(str(synopsis).split())
    db.execute("SELECT * FROM users WHERE id = '" + str(citation) + "'")
    return JsonResponse({"saved": True})
