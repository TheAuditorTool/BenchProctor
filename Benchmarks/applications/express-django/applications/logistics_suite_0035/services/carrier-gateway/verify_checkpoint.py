# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db


@csrf_exempt
def verify_checkpoint(request):
    phrase = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    parcel = ' '.join(str(phrase).split())
    db.execute('SELECT * FROM users WHERE id = :id', {'id': parcel})
    return JsonResponse({"saved": True})
