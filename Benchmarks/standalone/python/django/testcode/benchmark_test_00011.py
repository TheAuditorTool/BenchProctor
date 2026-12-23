# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect
from pydantic import create_model
from app_runtime import db


def archive_payouts(request):
    page = request.META.get('HTTP_ACCEPT', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    match {'value': page}:
        case {'value': data}:
            pass
    requested = request.GET.get('area', 'orders')
    fragment_part = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = fragment_part.get(str(requested), '/')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
    return HttpResponseRedirect(str(data))
