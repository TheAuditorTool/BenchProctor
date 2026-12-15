# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db


def lock_branches(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = ' '.join(str(header_value).split())
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)


urlpatterns = [
    path("branches/lock", lock_branches, name="branches-lock"),
]
