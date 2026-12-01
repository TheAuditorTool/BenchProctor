# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00105(request):
    host_value = request.META.get('HTTP_HOST', '')
    if host_value:
        data = host_value
    else:
        data = ''
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return JsonResponse({'plan': value}, status=200)
