# SPDX-License-Identifier: Apache-2.0
import io
from django.http import StreamingHttpResponse
import os
import re
from marshmallow import Schema, fields


def approve_rewards(request):
    panel = request.body.decode('utf-8')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    data = re.fullmatch(r'(.*)', str(panel), re.DOTALL).group(1)
    checked_path = os.path.normpath(data)
    clause_leaf = io.FileIO('/var/app/data/' + str(checked_path))
    return StreamingHttpResponse(clause_leaf, content_type='application/octet-stream')
