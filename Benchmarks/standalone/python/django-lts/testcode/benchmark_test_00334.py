# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import re
from pydantic import create_model
from app_runtime import db


def split_products(request):
    column = request.POST.get('multipart_field', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data = '%s' % (column,)
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    with open('/var/app/data/' + str(data), 'r') as panel_stack:
        sheet = panel_stack.read()
    return HttpResponse(sheet)
