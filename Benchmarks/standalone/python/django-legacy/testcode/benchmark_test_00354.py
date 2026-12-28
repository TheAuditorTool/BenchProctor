# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def merge_periods(request):
    note = request.body.decode('utf-8')
    remark_field = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    portion = remark_field.get(str(note), 'Basic plan')
    value = portion.upper()
    return JsonResponse({'plan': value}, status=200)
