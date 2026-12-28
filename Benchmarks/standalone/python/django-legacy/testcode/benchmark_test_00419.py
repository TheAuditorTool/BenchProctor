# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from marshmallow import Schema, fields


def summarize_departments(request):
    topic = request.FILES['upload'].read().decode('utf-8', 'ignore')
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    data = [excerpt_record for excerpt_record in [topic, None] if excerpt_record is not None][0]
    entry = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = entry.get(str(data), '/')
    return HttpResponse(status=302, headers={'Location': str(data)})
