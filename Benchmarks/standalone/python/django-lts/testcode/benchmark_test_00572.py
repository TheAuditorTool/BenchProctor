# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
from marshmallow import Schema, fields


def notify_payouts(request):
    sentence = (request.POST.getlist('tags') or [''])[0]
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    data = '{}'.format(sentence)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(data))
    return JsonResponse({"saved": True})
