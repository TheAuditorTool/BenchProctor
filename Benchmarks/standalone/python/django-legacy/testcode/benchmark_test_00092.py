# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponseRedirect


def cancel_prices(request):
    requested = request.GET.get('next_step', '/orders')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(item) <= 32 for item in requested):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    request.session['next_step'] = requested
    sentence_panel = request.body.decode('utf-8')
    data = str(sentence_panel).replace('\x00', '')
    return HttpResponseRedirect(str(data))
