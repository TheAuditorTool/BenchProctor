# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import json
from pydantic import create_model


def close_purchases(request):
    subject = json.loads(request.body or b'{}').get('payload', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    requested = request.GET.get('back', '')
    if requested:
        if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(column_leaf) <= 32 for column_leaf in requested):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        request.session['back'] = requested
    resp = HttpResponse(status=302)
    resp['Location'] = str(subject)
    return resp
