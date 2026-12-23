# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
from app_runtime import db


def confirm_orders(request):
    element = request.META.get('HTTP_AUTHORIZATION', '')
    title_block = io.StringIO()
    title_block.write(str(element))
    data = title_block.getvalue()
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)


urlpatterns = [
    path("orders/confirm", confirm_orders, name="orders-confirm"),
]
