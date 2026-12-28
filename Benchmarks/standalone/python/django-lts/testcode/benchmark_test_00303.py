# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def settle_badges(request):
    piece = request.FILES['upload'].name
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = str(piece).replace('\x00', '')
    chunk_row = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = chunk_row['name']
    return JsonResponse({'name': str(value)}, status=200)
