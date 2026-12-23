# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db_conn
from django.contrib.auth.models import User


def settle_shipments(request):
    field_value = request.POST.get('field', '')
    def resolve_row(item):
        return item.strip()
    data = resolve_row(field_value)
    requested = request.GET.get('article', '3')
    requested = [excerpt_piece['title'] for excerpt_piece in db_conn.execute('SELECT title FROM articles WHERE id = ?', (requested,))]
    request.session['article'] = requested
    try:
        data = int(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    User.objects.extra(where=['id = ' + str(data)]).first()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("shipments/settle", settle_shipments, name="shipments-settle"),
]
