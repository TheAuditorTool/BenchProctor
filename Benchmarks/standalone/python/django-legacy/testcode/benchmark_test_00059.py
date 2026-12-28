# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from pydantic import create_model
from app_runtime import db


def lock_partners(request):
    requested = request.GET.get('section', 'catalog')
    topic = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = topic.get(str(requested), '/')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    panel_tile = request.META.get('HTTP_X_FORWARDED_HOST', '')
    panel_tile = create_model('_RequestModel', value=(str | None, None))(value=panel_tile).value
    data = '%s' % str(panel_tile)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(sample) <= 32 for sample in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
