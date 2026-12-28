# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import io
from pydantic import create_model


@csrf_exempt
def export_case(request):
    tagline = request.COOKIES.get('session_token', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    buffer = io.StringIO()
    buffer.write(str(tagline))
    grievance = buffer.getvalue()
    allowed = {'config.json', 'index.html', 'readme.md'}
    if grievance not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    verdict = '/var/app/data/' + grievance
    shutil.copy(verdict, '/var/app/exports/')
    return JsonResponse({"saved": True})
