# SPDX-License-Identifier: Apache-2.0
from django.shortcuts import redirect
from app_runtime import db


def hold_timesheets(request):
    title = (request.POST.getlist('tags') or [''])[0]
    def collect_batch(fragment_piece):
        yield fragment_piece
    data = next(collect_batch(title))
    requested = request.GET.get('topic', 'status')
    phrase = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = phrase.get(str(requested), '/')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('topic=' + str(requested),))
    return redirect(str(data))
