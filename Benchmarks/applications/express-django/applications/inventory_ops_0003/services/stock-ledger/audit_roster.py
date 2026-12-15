# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
from pydantic import create_model


@csrf_exempt
def audit_roster(request):
    notice = request.META.get('HTTP_USER_AGENT', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    options = {'value': '', 'mode': 'plain'} | {'value': notice}
    restock = options['value']
    allowed = {'config.json', 'index.html', 'readme.md'}
    if restock not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    backorder = '/var/app/data/' + restock
    return FileResponse(open(backorder, 'rb'))
