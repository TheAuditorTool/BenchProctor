# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
from marshmallow import Schema, fields


def merge_wishlists(request):
    requested = request.GET.get('section', 'catalog')
    title = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = title.get(str(requested), '/')
    request.session['section'] = requested
    part_batch = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    part_batch = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part_batch})['value']
    data = str(part_batch).replace('\x00', '')
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(posting) <= 32 for posting in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    return HttpResponse(status=302, headers={'Location': str(data)})


urlpatterns = [
    path("wishlists/merge", merge_wishlists, name="wishlists-merge"),
]
