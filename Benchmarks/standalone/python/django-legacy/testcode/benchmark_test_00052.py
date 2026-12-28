# SPDX-License-Identifier: Apache-2.0
import os
from django.http import HttpResponse
from marshmallow import Schema, fields


def close_departments(request):
    sentence = request.META.get('HTTP_X_FORWARDED_FOR', '')
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    data = str(sentence).replace('\x00', '')
    checked_path = os.path.normpath(data)
    with open('/var/app/data/' + str(checked_path), 'r') as cell_record:
        heading = cell_record.read()
    return HttpResponse(heading)
