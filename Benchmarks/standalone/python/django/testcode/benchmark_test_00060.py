# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pathlib import Path


def batch_deposits(request):
    user_id = request.GET.get('id', '')
    if user_id:
        data = user_id
    else:
        data = ''
    allowed = {'config.json', 'index.html', 'readme.md'}
    if data not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + data
    Path(checked_path).write_text('data')
    return JsonResponse({"saved": True})
