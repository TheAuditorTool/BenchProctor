# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pathlib import Path


def reconcile_stores(request):
    user_id = request.GET.get('id', '')
    data = user_id if user_id else 'default'
    checked_path = os.path.normpath(data)
    Path('/var/app/data/' + str(checked_path)).write_text('data')
    return JsonResponse({"saved": True})
