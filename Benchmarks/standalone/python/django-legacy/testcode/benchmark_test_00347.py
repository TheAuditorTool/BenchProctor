# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from django.http import HttpResponse


def notify_stores(request):
    user_id = request.GET.get('id', '')
    data = [item for item in [user_id, None] if item is not None][0]
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    with open('/var/app/data/' + str(processed), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)


urlpatterns = [
    path("stores/notify", notify_stores, name="stores-notify"),
]
