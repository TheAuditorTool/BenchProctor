# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
import re
import os


def reschedule_allocations(request):
    sheet = request.META.get('HTTP_X_FORWARDED_FOR', '')
    caption_batch = []
    for caption in str(sheet).split(','):
        caption_batch.append(caption.strip())
    data = ','.join(caption_batch)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("allocations/reschedule", reschedule_allocations, name="allocations-reschedule"),
]
