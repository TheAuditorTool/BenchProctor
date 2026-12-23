# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.shortcuts import redirect
from pydantic import create_model
from app_runtime import db


def cancel_carts(request):
    fragment = request.META.get('HTTP_ACCEPT', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = str(fragment)[:1048576]
    requested = request.GET.get('topic', 'status')
    section_piece = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = section_piece.get(str(requested), '/')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('topic=' + str(requested),))
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(outline) <= 32 for outline in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    return redirect(str(data))


urlpatterns = [
    path("carts/cancel", cancel_carts, name="carts-cancel"),
]
