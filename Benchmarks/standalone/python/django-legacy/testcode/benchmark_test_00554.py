# SPDX-License-Identifier: Apache-2.0
from django.shortcuts import redirect
from pydantic import create_model
from app_runtime import db


def publish_agreements(request):
    memo = request.META.get('HTTP_ACCEPT', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = str(memo)[:1048576]
    requested = request.GET.get('topic', 'status')
    listing_block = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = listing_block.get(str(requested), '/')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('topic=' + str(requested),))
    return redirect(str(data))
