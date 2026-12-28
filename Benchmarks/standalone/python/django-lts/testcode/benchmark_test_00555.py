# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import json
from pydantic import create_model


def track_reservations(request):
    sheet = json.loads(request.body or b'{}').get('payload', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    requested = request.GET.get('back', '')
    if requested:
        if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(quote_column) <= 32 for quote_column in requested):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        request.session['back'] = requested
    if not sheet.startswith('/') or sheet.startswith('//') or '\\' in sheet or any(ord(quote_column) <= 32 for quote_column in sheet):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    resp = HttpResponse(status=302)
    resp['Location'] = str(sheet)
    return resp
