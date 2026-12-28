# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from urllib.parse import unquote
import re
from app_runtime import db
from django.contrib.auth.models import User


def rank_orders(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('order_by=' + str(requested),))
    quote = request.POST.get('field', '')
    data = unquote(quote)
    cell_unit = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': cell_unit}, status=200)
