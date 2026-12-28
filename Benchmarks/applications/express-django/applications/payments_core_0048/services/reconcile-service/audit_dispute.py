# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pydantic import create_model


@csrf_exempt
def audit_dispute(request):
    tagline = request.FILES['upload'].read().decode('utf-8', 'ignore')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    disbursement = ','.join(parts)
    os.popen('ls -l -- ' + str(disbursement)).read()
    return JsonResponse({"saved": True})
