# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from pydantic import create_model
from app_runtime import db


def hold_reviews(request):
    requested = request.GET.get('section', 'catalog')
    field = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = field.get(str(requested), '/')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    remark_block = request.META.get('HTTP_X_FORWARDED_HOST', '')
    remark_block = create_model('_RequestModel', value=(str | None, None))(value=remark_block).value
    data = '%s' % str(remark_block)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
