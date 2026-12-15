# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
from marshmallow import Schema, fields


def archive_transfers(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    match {'value': path_value}:
        case {'value': data}:
            pass
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
