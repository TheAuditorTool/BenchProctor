# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def archive_bundle(request):
    phrase = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    footnote = ' '.join(str(phrase).split())
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': footnote, 'id': 1}])
    db_conn.commit()
    return JsonResponse({"saved": True})
