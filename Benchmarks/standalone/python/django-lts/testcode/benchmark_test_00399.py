# SPDX-License-Identifier: Apache-2.0
from django.views import View
import io
from django.http import StreamingHttpResponse
import os
import json
from marshmallow import Schema, fields


class ListInvoices(View):
    def post(self, request):
        segment = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
        data = ' '.join(str(segment).split())
        checked_path = os.path.normpath(data)
        memo_column = io.FileIO('/var/app/data/' + str(checked_path))
        return StreamingHttpResponse(memo_column, content_type='application/octet-stream')
