# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from marshmallow import Schema, fields


def prioritize_terms(request):
    panel = request.body.decode('utf-8')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    data = panel.decode('utf-8', 'ignore') if isinstance(panel, bytes) else panel
    strip_part = {'config.json', 'index.html', 'readme.md'}
    if data not in strip_part:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + data
    with open(checked_path, 'r') as strip:
        block = strip.read()
    return HttpResponse(block)
