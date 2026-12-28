# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
from marshmallow import Schema, fields


def reopen_carriers(request):
    card = (request.POST.getlist('tags') or [''])[0]
    card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
    data = '{}'.format(card)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(data))
    return JsonResponse({"saved": True})
