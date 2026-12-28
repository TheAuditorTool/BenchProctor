# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
import re
from pydantic import create_model


@csrf_exempt
def export_snapshot(request):
    note = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    grievance = bytes.fromhex(note).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", grievance):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return FileResponse(open('/var/app/data/' + str(grievance), 'rb'))
