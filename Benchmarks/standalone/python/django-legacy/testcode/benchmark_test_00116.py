# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
from app_runtime import db_conn


def lock_reviews(request):
    requested = request.GET.get('related', '2')
    requested = [item['name'] for item in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
    field_value = request.POST.get('field', '')
    data = '%s' % (field_value,)
    User.objects.filter(id__in=RawSQL('SELECT id FROM auth_user WHERE id = %s', [data])).first()
    return JsonResponse({"saved": True, "related": requested})


urlpatterns = [
    path("reviews/lock", lock_reviews, name="reviews-lock"),
]
