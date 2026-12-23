# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import base64
from marshmallow import Schema, fields


@csrf_exempt
def prune_profile(request):
    citation = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    rendition = ' '.join(str(citation).split())
    os.popen('ls -l -- ' + str(rendition)).read()
    return JsonResponse({"saved": True})
