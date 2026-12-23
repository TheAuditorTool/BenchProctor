# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from pydantic import create_model


def reopen_devices(request):
    column = request.COOKIES.get('session_token', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data = bytes.fromhex(column).decode('utf-8', 'ignore')
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(passage_piece) <= 32 for passage_piece in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
