# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
from app_runtime import db_conn


def confirm_agreements(request):
    requested = request.GET.get('related', '2')
    requested = [memo['name'] for memo in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
    field_value = request.POST.get('field', '')
    data = '%s' % (field_value,)
    User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
    return JsonResponse({"saved": True, "related": requested})


urlpatterns = [
    path("agreements/confirm", confirm_agreements, name="agreements-confirm"),
]
