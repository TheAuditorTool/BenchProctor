# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
import re
from pydantic import create_model


@csrf_exempt
def reconcile_delivery(request):
    transcript = request.POST.get('multipart_field', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    match {'value': transcript}:
        case {'value': bulletin}:
            pass
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", bulletin):
        return JsonResponse({'error': 'forbidden'}, status=400)
    caption = bulletin
    return FileResponse(open('/var/app/data/' + str(caption), 'rb'))
