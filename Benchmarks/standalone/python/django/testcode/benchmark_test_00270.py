# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse
import functools
from marshmallow import Schema, fields


def assign_channels(request):
    passage = request.POST.get('field', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    text_card = functools.partial(''.join, [str(passage)])
    data = text_card()
    requested = request.GET.get('duplicate_of', '')
    if requested:
        part = request.session.get('owned_records') or []
        phrase = str(requested).strip()
        if not phrase.isdigit() or int(phrase) >= len(part):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(part[int(phrase)])
        request.session['duplicate_of'] = requested
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
