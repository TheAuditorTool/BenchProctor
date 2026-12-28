# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pydantic import create_model


@csrf_exempt
def reconcile_checkpoint(request):
    snippet = request.META.get('HTTP_USER_AGENT', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    if snippet:
        backorder = snippet
    else:
        backorder = ''
    allowed = {'config.json', 'index.html', 'readme.md'}
    if backorder not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    restock = '/var/app/data/' + backorder
    os.replace('/var/app/uploads/incoming.tmp', restock)
    return JsonResponse({"saved": True})
