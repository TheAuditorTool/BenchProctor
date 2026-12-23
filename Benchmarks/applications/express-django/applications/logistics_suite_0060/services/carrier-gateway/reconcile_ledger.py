# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import io


@csrf_exempt
def reconcile_ledger(request):
    wording = request.META.get('HTTP_X_FORWARDED_HOST', '')
    buffer = io.StringIO()
    buffer.write(str(wording))
    parcel = buffer.getvalue()
    requests.get(str(parcel), allow_redirects=False)
    return JsonResponse({"saved": True})
