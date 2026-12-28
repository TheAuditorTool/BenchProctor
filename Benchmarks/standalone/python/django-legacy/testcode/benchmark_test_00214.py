# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def schedule_customers(request):
    topic = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = '%s' % (topic,)
    row_group = json.JSONDecoder().decode(str(data))
    return JsonResponse({'parsed': str(row_group)}, status=200)
