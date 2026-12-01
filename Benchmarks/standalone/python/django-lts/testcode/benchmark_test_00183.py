# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00183(request):
    upload_name = request.FILES['upload'].name
    request.session.update({'data': str(upload_name)})
    return JsonResponse({"saved": True})
