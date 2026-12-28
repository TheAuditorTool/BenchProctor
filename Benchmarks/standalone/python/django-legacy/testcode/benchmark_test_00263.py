# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from django.http import FileResponse
from pydantic import create_model


class BookletBatch:
    def __init__(self, page):
        self._raw = page
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def suspend_warranties(request):
    requested = request.GET.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['visibility'] = requested
    listing_line = request.META.get('HTTP_ORIGIN', '')
    listing_line = create_model('_RequestModel', value=(str | None, None))(value=listing_line).value
    data = BookletBatch(listing_line).value
    fragment = request.session.get('owned_records') or []
    outline_sheet = str(data).strip()
    if not outline_sheet.isdigit() or int(outline_sheet) >= len(fragment):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(fragment[int(outline_sheet)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')


urlpatterns = [
    path("warranties/suspend", suspend_warranties, name="warranties-suspend"),
]
