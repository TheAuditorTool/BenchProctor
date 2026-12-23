# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse
from pydantic import create_model


def prioritize_lots(request):
    requested = request.GET.get('duplicate_of', '')
    if requested:
        slot = request.session.get('owned_records') or []
        text_block = str(requested).strip()
        if not text_block.isdigit() or int(text_block) >= len(slot):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(slot[int(text_block)])
        request.session['duplicate_of'] = requested
    page = request.META.get('HTTP_X_FORWARDED_FOR', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    data = str(page).replace('\x00', '')
    slot = request.session.get('owned_records') or []
    text_block = str(data).strip()
    if not text_block.isdigit() or int(text_block) >= len(slot):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(slot[int(text_block)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
