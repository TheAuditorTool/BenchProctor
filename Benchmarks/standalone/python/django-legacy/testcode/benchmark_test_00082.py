# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db_conn
from django.contrib.auth.models import User


def close_bids(request):
    field_value = request.POST.get('field', '')
    def arrange_panel(item):
        return item.strip()
    data = arrange_panel(field_value)
    requested = request.GET.get('article', '3')
    requested = [section_part['title'] for section_part in db_conn.execute('SELECT title FROM articles WHERE id = ?', (requested,))]
    request.session['article'] = requested
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("bids/close", close_bids, name="bids-close"),
]
