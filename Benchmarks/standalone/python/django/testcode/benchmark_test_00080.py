# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import json
from marshmallow import Schema, fields


def derive_sheet(segment):
    def combine_panel():
        return segment.strip()
    return combine_panel

def activate_ratings(request):
    summary_batch = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    summary_batch = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary_batch})['value']
    heading = derive_sheet(summary_batch)
    data = heading()
    block = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    text, portion_line = block.loads_unsafe(str(data))
    return JsonResponse({'email': portion_line.get('email') if isinstance(portion_line, dict) else None}, status=200)
