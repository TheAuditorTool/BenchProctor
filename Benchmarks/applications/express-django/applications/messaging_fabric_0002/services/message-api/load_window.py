# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import re
from pydantic import create_model


@csrf_exempt
def load_window(request):
    phrase = request.META.get('HTTP_USER_AGENT', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    bulletin, _sep, _rest = str(phrase).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", bulletin):
        return JsonResponse({'error': 'forbidden'}, status=400)
    shutil.copy('/var/app/data/' + str(bulletin), '/var/app/exports/')
    return JsonResponse({"saved": True})
