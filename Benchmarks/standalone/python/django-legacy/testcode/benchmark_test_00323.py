# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


def settle_addresses(request):
    upload_name = request.FILES['upload'].name
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    options = {'value': '', 'mode': 'plain'} | {'value': upload_name}
    data = options['value']
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if result is not None:
        value = result['name']
        return JsonResponse({'name': str(value)}, status=200)
    else:
        return JsonResponse({'error': 'not found'}, status=404)
    return JsonResponse({"saved": True})
