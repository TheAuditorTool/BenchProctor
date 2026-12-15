# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse


def rank_campaigns(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    match {'value': ua_value}:
        case {'value': data}:
            pass
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
