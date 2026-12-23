# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def export_digest(request):
    subtitle = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    grievance = subtitle if subtitle else 'default'
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': grievance, 'id': 1}])
    db_conn.commit()
    return JsonResponse({"saved": True})
