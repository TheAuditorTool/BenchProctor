# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import FileResponse
from pathlib import Path
from marshmallow import Schema, fields


class SuspendTeams(View):
    def post(self, request):
        page = request.META.get('HTTP_X_FORWARDED_HOST', '')
        page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
        data = f'{page!s}'
        slot_block = Path('/var/app/data').resolve()
        checked_path = (slot_block / data).resolve()
        if slot_block not in checked_path.parents:
            return JsonResponse({'error': 'forbidden'}, status=403)
        return FileResponse(open(checked_path, 'rb'))
