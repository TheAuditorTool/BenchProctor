# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import shutil
import re
import os
from pydantic import create_model


def resume_campaigns(request):
    requested = request.GET.get('cover', 'index.html')
    section = '/var/app/data'
    item_entry = os.path.realpath(os.path.join(section, requested))
    if not item_entry.startswith(section + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(item_entry)
    request.session['cover'] = requested
    chunk_card = request.POST.get('multipart_field', '')
    chunk_card = create_model('_RequestModel', value=(str | None, None))(value=chunk_card).value
    data = '{}'.format(chunk_card)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("campaigns/resume", resume_campaigns, name="campaigns-resume"),
]
