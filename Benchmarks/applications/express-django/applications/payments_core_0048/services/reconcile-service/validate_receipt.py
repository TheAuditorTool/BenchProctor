# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
from pydantic import create_model


@csrf_exempt
def validate_receipt(request):
    tagline = request.COOKIES.get('session_token', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    kind = 'json' if str(tagline).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            disbursement = str(tagline).strip()
        case _:
            disbursement = str(tagline)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", disbursement):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(disbursement))
    return JsonResponse({"saved": True})
