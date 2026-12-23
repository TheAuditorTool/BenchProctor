# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
from marshmallow import Schema, fields


@csrf_exempt
def rotate_record(request):
    subtitle = request.META.get('HTTP_X_FORWARDED_FOR', '')
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    persona = '%s' % (subtitle,)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    excerpt = '/var/app/data/' + persona
    with open(excerpt, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
