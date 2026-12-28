# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def transfer_devices(request):
    entry = request.META.get('HTTP_ACCEPT', '')
    subject_batch = str(entry).split(',')
    data = ' '.join(subject_batch)
    field = json.JSONDecoder().decode(str(data))
    return JsonResponse({'parsed': str(field)}, status=200)
