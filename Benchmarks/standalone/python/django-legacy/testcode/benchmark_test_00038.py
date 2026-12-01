# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os


def BenchmarkTest00038(request):
    upload_name = request.FILES['upload'].name
    data = f'{upload_name!s}'
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
