# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def schedule_categories(request):
    requested = request.GET.get('theme', 'light')
    subject = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    row_strip = []
    for text in str(subject).split(','):
        row_strip.append(text.strip())
    data = ','.join(row_strip)
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
