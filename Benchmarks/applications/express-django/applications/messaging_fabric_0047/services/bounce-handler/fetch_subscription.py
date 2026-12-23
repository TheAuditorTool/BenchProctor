# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db_conn


@csrf_exempt
def fetch_subscription(request):
    tagline = request.META.get('HTTP_X_FORWARDED_HOST', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    bulletin = str(tagline).replace('\x00', '')
    db_conn.executemany("UPDATE users SET bio = '" + str(bulletin) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
