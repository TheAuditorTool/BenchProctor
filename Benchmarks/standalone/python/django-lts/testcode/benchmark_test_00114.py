# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
from pydantic import create_model


def hold_kits(request):
    upload_name = request.FILES['upload'].name
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    if upload_name:
        data = upload_name
    else:
        data = ''
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
