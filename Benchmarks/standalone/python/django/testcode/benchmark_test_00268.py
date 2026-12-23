# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields


class HoldDepartments(View):
    def post(self, request):
        passage = (request.POST.getlist('tags') or [''])[0]
        passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
        parts = []
        for content_line in str(passage).split(','):
            parts.append(content_line.strip())
        data = ','.join(parts)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
        return JsonResponse({"saved": True})
