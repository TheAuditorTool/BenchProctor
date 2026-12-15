# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def submit_registrations(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    data = '{}'.format(upload_text)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
