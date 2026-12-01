# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00162(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(forwarded_ip))
    if label is None:
        return JsonResponse({'error': 'unknown plan'}, status=404)
    value = label.upper()
    return JsonResponse({'plan': value}, status=200)
