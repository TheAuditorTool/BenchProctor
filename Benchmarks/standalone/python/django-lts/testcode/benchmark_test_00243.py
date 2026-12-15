# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
from marshmallow import Schema, fields


logging.basicConfig(level=logging.INFO)

def confirm_pledges(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = '%s' % (path_value,)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    logging.info('User action: ' + str(processed))
    return JsonResponse({"saved": True})
