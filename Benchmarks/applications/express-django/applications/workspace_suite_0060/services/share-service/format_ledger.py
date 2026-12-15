# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from marshmallow import Schema, fields


@csrf_exempt
def format_ledger(request):
    remark = request.body.decode('utf-8')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    headline = remark if remark else 'default'
    with open('/var/app/data/' + str(headline), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
