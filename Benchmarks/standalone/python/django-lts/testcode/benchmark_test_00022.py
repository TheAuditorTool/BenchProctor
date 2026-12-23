# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from django.http import FileResponse


def resume_visits(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    data, item, chunk_strip = str(ua_value).partition('\x00')
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')


urlpatterns = [
    path("visits/resume", resume_visits, name="visits-resume"),
]
