# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re
from marshmallow import Schema, fields


@csrf_exempt
def annotate_report(request):
    snippet = request.body.decode('utf-8')
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    note = snippet.decode('utf-8', 'ignore') if isinstance(snippet, bytes) else snippet
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", note):
        return JsonResponse({'error': 'forbidden'}, status=400)
    citation = note
    subprocess.Popen('echo ' + str(citation), shell=True).wait()
    return JsonResponse({"saved": True})
