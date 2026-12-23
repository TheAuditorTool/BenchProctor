# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from django.http import HttpResponse
from pydantic import create_model
from app_runtime import db


def tally_milestones(request):
    cell = request.POST.get('multipart_field', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = '%s' % (cell,)
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/data/' + str(data), 'r') as draft_panel:
        column = draft_panel.read()
    return HttpResponse(column)
