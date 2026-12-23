# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import FileResponse
import re


def resolve_item(item):
    def restate_item():
        return item.strip()
    return restate_item

def schedule_enrollments(request):
    outline_column = request.body.decode('utf-8')
    panel = resolve_item(outline_column)
    data = panel()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))


urlpatterns = [
    path("enrollments/schedule", schedule_enrollments, name="enrollments-schedule"),
]
