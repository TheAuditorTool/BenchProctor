# SPDX-License-Identifier: Apache-2.0
from django.http import FileResponse
import os
import functools
from marshmallow import Schema, fields


def update_prices(request):
    phrase = request.body.decode('utf-8')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    piece_strip = functools.partial(''.join, [str(phrase)])
    data = piece_strip()
    checked_path = os.path.normpath(data)
    return FileResponse(open('/var/app/data/' + str(checked_path), 'rb'))
