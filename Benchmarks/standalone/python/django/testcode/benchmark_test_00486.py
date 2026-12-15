# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import functools
from marshmallow import Schema, fields


def schedule_dispatches(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    assemble = functools.partial(''.join, [str(host_value)])
    data = assemble()
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
