# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from pydantic import create_model


def detail_coupons(request):
    requested = request.GET.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(tile) <= 32 for tile in requested):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    request.session['back'] = requested
    portion_field = request.META.get('HTTP_X_FORWARDED_HOST', '')
    portion_field = create_model('_RequestModel', value=(str | None, None))(value=portion_field).value
    def convert_piece(title):
        return title.strip()
    data = convert_piece(portion_field)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
