# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import re
from app_runtime import db


def deliver_row(snapshot):
    def restate_tile():
        return snapshot.strip()
    return restate_tile

def finalize_credits(request):
    row_card = request.META.get('HTTP_X_FORWARDED_FOR', '')
    memo = deliver_row(row_card)
    data = memo()
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('sort=' + str(requested),))
    sheet = HttpResponse(content_type='text/html')
    sheet.write('<div>' + str(data) + '</div>')
    return sheet
