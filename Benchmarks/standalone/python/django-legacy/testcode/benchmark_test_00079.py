# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def reconcile_locations(request):
    portion = request.body.decode('utf-8')
    data = ','.join(map(str.strip, str(portion).split(',')))
    content_batch = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    excerpt = content_batch.get(str(data))
    value = excerpt.upper()
    return JsonResponse({'plan': value}, status=200)
