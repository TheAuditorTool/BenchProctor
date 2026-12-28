# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.shortcuts import redirect
from app_runtime import db


def confirm_leads(request):
    extent = (request.POST.getlist('tags') or [''])[0]
    def unfold_strip(note_card):
        yield note_card
    data = next(unfold_strip(extent))
    requested = request.GET.get('topic', 'status')
    title = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = title.get(str(requested), '/')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('topic=' + str(requested),))
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(caption_record) <= 32 for caption_record in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    return redirect(str(data))


urlpatterns = [
    path("leads/confirm", confirm_leads, name="leads-confirm"),
]
