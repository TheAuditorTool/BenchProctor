# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from pydantic import create_model


def track_promotions(request):
    requested = request.GET.get('next_step', '')
    if requested:
        if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(phrase) <= 32 for phrase in requested):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        request.session['next_step'] = requested
    detail_unit = request.POST.get('field', '')
    detail_unit = create_model('_RequestModel', value=(str | None, None))(value=detail_unit).value
    text_page = 'json' if str(detail_unit).lstrip().startswith('{') else 'text'
    match text_page:
        case 'json':
            data = str(detail_unit).strip()
        case _:
            data = str(detail_unit)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(phrase) <= 32 for phrase in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
