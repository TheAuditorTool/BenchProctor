# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def cancel_jobs(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = [item for item in [header_value, None] if item is not None][0]
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
