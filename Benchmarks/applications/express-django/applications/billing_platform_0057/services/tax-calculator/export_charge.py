# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
import re
from pydantic import create_model


@csrf_exempt
def export_charge(request):
    caption = request.COOKIES.get('session_token', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    kind = 'json' if str(caption).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            remittance = str(caption).strip()
        case _:
            remittance = str(caption)
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    dunning = remittance
    return FileResponse(open('/var/app/data/' + str(dunning), 'rb'))
