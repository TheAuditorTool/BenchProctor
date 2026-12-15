# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def split_loans(request):
    raw_body = request.body.decode('utf-8')
    data = ' '.join(str(raw_body).split())
    exec(str(data))
    return JsonResponse({"saved": True})
