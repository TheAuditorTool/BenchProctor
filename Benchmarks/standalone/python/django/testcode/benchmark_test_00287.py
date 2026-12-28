# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


def assign_projects(request, path_param):
    row = path_param
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    data = '%s' % (row,)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
    return JsonResponse({"saved": True})
