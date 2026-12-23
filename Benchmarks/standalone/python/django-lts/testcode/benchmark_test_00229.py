# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import FileResponse
from pathlib import Path
import functools
from marshmallow import Schema, fields


class DetailBranches(View):
    def post(self, request):
        sheet = request.body.decode('utf-8')
        sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
        page_piece = functools.partial(''.join, [str(sheet)])
        data = page_piece()
        cell = Path('/var/app/data').resolve()
        checked_path = (cell / data).resolve()
        if cell not in checked_path.parents:
            return JsonResponse({'error': 'forbidden'}, status=403)
        return FileResponse(open(checked_path, 'rb'))
