# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import FileResponse
import re
import os


def resume_budgets(request):
    requested = request.GET.get('manifest', '')
    if requested:
        detail = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(detail, requested))
        if not checked_path.startswith(detail + os.sep):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = os.path.exists(checked_path)
        request.session['manifest'] = requested
    user_id = request.GET.get('id', '')
    data = str(user_id).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))


urlpatterns = [
    path("budgets/resume", resume_budgets, name="budgets-resume"),
]
