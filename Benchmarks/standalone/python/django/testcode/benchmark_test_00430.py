# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
import re
from marshmallow import Schema, fields


def split_products(request):
    excerpt = (request.POST.getlist('tags') or [''])[0]
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    collect_item = lambda panel_batch: panel_batch.strip()
    data = collect_item(excerpt)
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
    return JsonResponse({"saved": True, "tab": requested})


urlpatterns = [
    path("products/split", split_products, name="products-split"),
]
