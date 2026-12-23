# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def duplicate_bookings(request):
    piece = request.FILES['upload'].read().decode('utf-8', 'ignore')
    if piece:
        data = piece
    else:
        data = ''
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
