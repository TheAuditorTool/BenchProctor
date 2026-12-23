# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import base64
from marshmallow import Schema, fields


@csrf_exempt
def rotate_profile(request):
    snippet = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    restock = '%s' % (snippet,)
    subprocess.Popen(['ls', '-l', '--', restock], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
