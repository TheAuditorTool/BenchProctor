# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from urllib.parse import unquote
from app_runtime import db
from django.contrib.auth.models import User


def pin_milestones(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('order_by=' + str(requested),))
    section = request.POST.get('field', '')
    data = unquote(section)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    item_stack = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': item_stack}, status=200)


urlpatterns = [
    path("milestones/pin", pin_milestones, name="milestones-pin"),
]
