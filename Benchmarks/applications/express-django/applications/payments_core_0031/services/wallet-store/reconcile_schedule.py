# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re
import base64
from marshmallow import Schema, fields


@csrf_exempt
def reconcile_schedule(request):
    notice = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    disbursement = notice if notice else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(disbursement)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(disbursement) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
