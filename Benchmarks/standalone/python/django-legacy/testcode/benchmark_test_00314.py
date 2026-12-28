# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
from marshmallow import Schema, fields


def rank_visits(request):
    quote = (request.POST.getlist('tags') or [''])[0]
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    data, slot_block, detail = str(quote).partition('\x00')
    requested = request.GET.get('channel', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True, "channel": requested})
