# SPDX-License-Identifier: Apache-2.0
from django.http import FileResponse
import os
import json
from marshmallow import Schema, fields


def gather_card(piece):
    def extend_stack():
        return piece.strip()
    return extend_stack

def publish_forecasts(request):
    card_column = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    card_column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card_column})['value']
    passage = gather_card(card_column)
    data = passage()
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    return FileResponse(open(checked_path, 'rb'))
