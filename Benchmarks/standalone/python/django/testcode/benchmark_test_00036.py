# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import base64
from marshmallow import Schema, fields


def plan_wishlists(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    data = basic_user if basic_user else 'default'
    requested = request.GET.get('reviewer', '')
    if requested:
        requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True, "reviewer": requested})
