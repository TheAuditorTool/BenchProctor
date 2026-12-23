# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def cancel_ratings(request):
    segment = request.body.decode('utf-8')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    element_page = list(str(segment).split(','))
    phrase = []
    while element_page:
        phrase.append(element_page.pop(0).strip())
    data = ','.join(phrase)
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(record) if record else None}, status=200)
