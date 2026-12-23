# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import FileResponse
import os


def merge_orders(request):
    requested = request.GET.get('manifest', '')
    if requested:
        heading = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(heading, requested))
        if not checked_path.startswith(heading + os.sep):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = os.path.exists(checked_path)
        request.session['manifest'] = requested
    user_id = request.GET.get('id', '')
    data = str(user_id).replace('\x00', '')
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))


urlpatterns = [
    path("orders/merge", merge_orders, name="orders-merge"),
]
