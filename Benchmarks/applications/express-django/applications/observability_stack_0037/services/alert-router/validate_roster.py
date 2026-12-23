# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def validate_roster(request):
    snippet = request.COOKIES.get('session_token', '')
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    reader = make_reader(snippet)
    gauge = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(gauge)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(gauge) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
