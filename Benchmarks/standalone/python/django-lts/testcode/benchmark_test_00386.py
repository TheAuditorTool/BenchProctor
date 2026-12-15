# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse


def confirm_shipments(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    strip_value = lambda v: v.strip()
    data = strip_value(tag_value)
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    processed = target
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(processed)
    return resp
