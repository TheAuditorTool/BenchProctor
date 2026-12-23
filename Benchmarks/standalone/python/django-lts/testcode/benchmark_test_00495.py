# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np


def schedule_subscriptions(request):
    segment = request.body.decode('utf-8')
    column_row = list(str(segment).split(','))
    snapshot = []
    while column_row:
        snapshot.append(column_row.pop(0).strip())
    data = ','.join(snapshot)
    chunk = str(data).split(',')
    count = np.int16(0)
    for content in chunk:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)


urlpatterns = [
    path("subscriptions/schedule", schedule_subscriptions, name="subscriptions-schedule"),
]
