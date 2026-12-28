# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
from marshmallow import Schema, fields


def extend_pledges(request):
    sentence = (request.POST.getlist('tags') or [''])[0]
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    data, _sep, _rest = str(sentence).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return JsonResponse({"saved": True})
