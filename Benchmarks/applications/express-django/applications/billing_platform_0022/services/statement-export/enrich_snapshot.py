# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
from pydantic import create_model


@csrf_exempt
def enrich_snapshot(request):
    memo = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    remittance = ' '.join(str(memo).split())
    allowed = {'config.json', 'index.html', 'readme.md'}
    if remittance not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    arrears = '/var/app/data/' + remittance
    with open(arrears, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
