# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def validate_delivery(request):
    memo = request.FILES['upload'].name
    reader = make_reader(memo)
    bulletin = reader()
    parsed = json.loads(bulletin)
    return JsonResponse({'parsed': str(parsed)}, status=200)
