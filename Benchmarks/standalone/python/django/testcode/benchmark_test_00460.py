# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse
from marshmallow import Schema, fields


def close_batches(request):
    phrase = request.FILES['upload'].name
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    data = '{}'.format(phrase)
    subject_lot = request.session.get('owned_records') or []
    segment = str(data).strip()
    if not segment.isdigit() or int(segment) >= len(subject_lot):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(subject_lot[int(segment)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
