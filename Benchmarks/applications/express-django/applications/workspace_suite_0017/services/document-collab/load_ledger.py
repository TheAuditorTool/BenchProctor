# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path
from pydantic import create_model


@csrf_exempt
def load_ledger(request):
    phrase = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    base = Path('/var/app/data').resolve()
    memo = (base / phrase).resolve()
    if base not in memo.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.replace('/var/app/uploads/incoming.tmp', memo)
    return JsonResponse({"saved": True})
