# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db


def hold_purchases(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    data = str(upload_text)[:1048576]
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)


urlpatterns = [
    path("purchases/hold", hold_purchases, name="purchases-hold"),
]
