# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from django.http import FileResponse
import functools
from app_runtime import db


def review_venues(request, path_param):
    row = path_param
    tile_group = functools.partial(''.join, [str(row)])
    data = tile_group()
    requested = request.GET.get('duplicate_of', '')
    if requested:
        paragraph = request.session.get('owned_records') or []
        cell = str(requested).strip()
        if not cell.isdigit() or int(cell) >= len(paragraph):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(paragraph[int(cell)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('duplicate_of=' + str(requested),))
    paragraph = request.session.get('owned_records') or []
    cell = str(data).strip()
    if not cell.isdigit() or int(cell) >= len(paragraph):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(paragraph[int(cell)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')


urlpatterns = [
    path("venues/review/<path:path_param>", review_venues, name="venues-review"),
]
