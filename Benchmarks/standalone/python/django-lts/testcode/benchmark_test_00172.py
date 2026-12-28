# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def pause_donations(request):
    topic = request.FILES['upload'].name
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = str(topic).replace('\x00', '')
    topic_item = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (topic_item or {'name': 'anonymous'})['name']
    return JsonResponse({'name': str(value)}, status=200)
