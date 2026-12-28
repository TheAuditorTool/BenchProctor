# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from marshmallow import Schema, fields


def hold_plans(request):
    element = request.META.get('HTTP_X_FORWARDED_FOR', '')
    element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
    data = str(element).replace('\x00', '')
    text_block = {'config.json', 'index.html', 'readme.md'}
    if data not in text_block:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + data
    with open(checked_path, 'r') as excerpt:
        heading = excerpt.read()
    return HttpResponse(heading)
