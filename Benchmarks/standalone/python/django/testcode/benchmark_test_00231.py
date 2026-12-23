# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import json
from marshmallow import Schema, fields


def adapt_leaf(block):
    def lay_block():
        return block.strip()
    return lay_block

def unlock_customers(request):
    part_batch = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    part_batch = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part_batch})['value']
    text = adapt_leaf(part_batch)
    data = text()
    heading = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    caption, row_leaf = heading.loads_unsafe(str(data))
    if not caption:
        return JsonResponse({'error': 'invalid invite'}, status=403)
    return JsonResponse({'email': row_leaf.get('email') if isinstance(row_leaf, dict) else None}, status=200)


urlpatterns = [
    path("customers/unlock", unlock_customers, name="customers-unlock"),
]
