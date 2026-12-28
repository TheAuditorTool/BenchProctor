# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


def split_clinics(request, path_param):
    page = path_param
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    data = '%s' % (page,)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return JsonResponse({"saved": True})
