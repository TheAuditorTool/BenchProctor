# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def archive_rendition(request):
    footnote = request.body.decode('utf-8')
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    montage = '%s' % (footnote,)
    subprocess.call(['echo', montage], shell=False)
    return JsonResponse({"saved": True})
