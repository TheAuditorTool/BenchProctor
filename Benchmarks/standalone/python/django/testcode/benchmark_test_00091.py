# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from marshmallow import Schema, fields


def duplicate_accounts(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    data = ' '.join(str(auth_header).split())
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
