# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse


def pin_teams(request):
    title_item = request.GET.get('id', '')
    if title_item:
        data = title_item
    else:
        data = ''
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(slot_field) <= 32 for slot_field in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    return HttpResponse(status=302, headers={'Location': str(data)})
