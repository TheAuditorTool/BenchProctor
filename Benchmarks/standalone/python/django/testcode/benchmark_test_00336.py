# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


def transfer_categories(request):
    row = request.META.get('HTTP_AUTHORIZATION', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    data = '%s' % (row,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


urlpatterns = [
    path("categories/transfer", transfer_categories, name="categories-transfer"),
]
