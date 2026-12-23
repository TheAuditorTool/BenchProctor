# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
from pydantic import create_model


@csrf_exempt
def annotate_bundle(request):
    memo = request.COOKIES.get('session_token', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    verdict = ','.join(parts)
    shutil.copy('/var/app/data/' + str(verdict), '/var/app/exports/')
    return JsonResponse({"saved": True})
