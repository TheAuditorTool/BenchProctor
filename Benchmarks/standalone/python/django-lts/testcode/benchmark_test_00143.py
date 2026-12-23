# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db


def schedule_patients(request):
    requested = request.GET.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['scope'] = requested
    item = request.body.decode('utf-8')
    def tidy_slip(outline_stack):
        return outline_stack.strip()
    data = tidy_slip(item)
    clause = request.session.get('owned_records') or []
    sheet = str(data).strip()
    if not sheet.isdigit() or int(sheet) >= len(clause):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(clause[int(sheet)])
    cell = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(cell) if cell else None}, status=200)


urlpatterns = [
    path("patients/schedule", schedule_patients, name="patients-schedule"),
]
