# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from django.http import FileResponse


def track_rentals(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    kind = 'json' if str(upload_text).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(upload_text).strip()
        case _:
            data = str(upload_text)
    owned_records = request.session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return JsonResponse({'error': 'forbidden'}, status=403)
    processed = str(owned_records[int(position)])
    record_id = int(str(processed))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')


urlpatterns = [
    path("rentals/track", track_rentals, name="rentals-track"),
]
