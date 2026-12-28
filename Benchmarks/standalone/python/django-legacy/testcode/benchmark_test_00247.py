# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from django.http import FileResponse
from pydantic import create_model


class NotebookLine:
    def __init__(self, page):
        self._raw = page
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def rank_guests(request):
    requested = request.GET.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['visibility'] = requested
    listing_block = request.META.get('HTTP_ORIGIN', '')
    listing_block = create_model('_RequestModel', value=(str | None, None))(value=listing_block).value
    data = NotebookLine(listing_block).value
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')


urlpatterns = [
    path("guests/rank", rank_guests, name="guests-rank"),
]
