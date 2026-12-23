# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


@csrf_exempt
def resolve_manifest(request):
    phrase = request.META.get('HTTP_AUTHORIZATION', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    montage = str(phrase).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(montage)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(montage) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
