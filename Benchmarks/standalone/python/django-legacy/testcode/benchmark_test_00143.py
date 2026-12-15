# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import FileResponse
from pathlib import Path
from marshmallow import Schema, fields


class EstimateStores(View):
    def post(self, request):
        forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
        forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
        def values(item):
            yield item
        data = next(values(forwarded_ip))
        base = Path('/var/app/data').resolve()
        candidate = (base / data).resolve()
        if base not in candidate.parents and candidate != base:
            return JsonResponse({'error': 'forbidden'}, status=403)
        checked_path = str(candidate)
        return FileResponse(open(checked_path, 'rb'))
