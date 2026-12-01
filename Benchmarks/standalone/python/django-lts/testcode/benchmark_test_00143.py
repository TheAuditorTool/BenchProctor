# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00143(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data, _sep, _rest = str(header_value).partition('\x00')
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return JsonResponse({'plan': value}, status=200)
