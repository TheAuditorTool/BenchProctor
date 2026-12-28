# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
import os
from pydantic import create_model


@csrf_exempt
def validate_digest(request):
    citation = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    if citation:
        dunning = citation
    else:
        dunning = ''
    base_dir = '/var/app/data'
    remittance = os.path.realpath(os.path.join(base_dir, dunning))
    if not remittance.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return FileResponse(open(remittance, 'rb'))
