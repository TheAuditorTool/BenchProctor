# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import re
from pydantic import create_model


@csrf_exempt
def archive_snapshot(request):
    citation = request.POST.get('multipart_field', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    persona = ','.join(map(str.strip, str(citation).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", persona):
        return JsonResponse({'error': 'forbidden'}, status=400)
    preface = persona
    shutil.copy('/var/app/data/' + str(preface), '/var/app/exports/')
    return JsonResponse({"saved": True})
