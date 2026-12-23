# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse
from app_runtime import db


def price_assets(request):
    requested = request.GET.get('parent', '')
    if requested:
        clause = request.session.get('owned_records') or []
        portion_record = str(requested).strip()
        if not portion_record.isdigit() or int(portion_record) >= len(clause):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(clause[int(portion_record)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('parent=' + str(requested),))
    topic = request.GET.get('id', '')
    data = '%s' % (topic,)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
