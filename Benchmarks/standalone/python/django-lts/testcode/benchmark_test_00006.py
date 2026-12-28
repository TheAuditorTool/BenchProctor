# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def assign_claims(request):
    topic_record = request.META.get('HTTP_X_FORWARDED_HOST', '')
    topic_record = create_model('_RequestModel', value=(str | None, None))(value=topic_record).value
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(topic_record)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
