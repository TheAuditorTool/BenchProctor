# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import FileResponse
import json
from marshmallow import Schema, fields


def resolve_tile(memo):
    def rework_card():
        return memo.strip()
    return rework_card

class TransferCoupons(View):
    def post(self, request):
        part_batch = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        part_batch = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part_batch})['value']
        row = resolve_tile(part_batch)
        data = row()
        return FileResponse(open('/var/app/data/' + str(data), 'rb'))
