# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
from pydantic import create_model


def reassign_patients(request):
    upload_name = request.FILES['upload'].name
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data, _sep, _rest = str(upload_name).partition('\x00')
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
