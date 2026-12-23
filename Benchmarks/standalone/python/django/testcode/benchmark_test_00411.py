# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pathlib import Path


def submit_events(request):
    user_id = request.GET.get('id', '')
    data = user_id if user_id else 'default'
    heading = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(heading, data))
    if not checked_path.startswith(heading + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    Path(checked_path).write_text('data')
    return JsonResponse({"saved": True})
