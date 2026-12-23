# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from marshmallow import Schema, fields


def reopen_agreements(request):
    block = request.body.decode('utf-8')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    data = block.decode('utf-8', 'ignore') if isinstance(block, bytes) else block
    with open('/var/app/data/' + str(data), 'r') as cell_unit:
        text = cell_unit.read()
    return HttpResponse(text)
