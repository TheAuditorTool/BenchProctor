# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pathlib import Path
import os
from marshmallow import Schema, fields


class ReassignSegments(View):
    def post(self, request):
        requested = request.GET.get('cover', 'index.html')
        heading = Path('/var/app/data').resolve()
        checked_path = (heading / requested).resolve()
        if heading not in checked_path.parents:
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = os.path.exists(checked_path)
        request.session['cover'] = requested
        field_extent = request.META.get('HTTP_X_FORWARDED_HOST', '')
        field_extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_extent})['value']
        data = '%s' % str(field_extent)
        Path('/var/app/data/' + str(data)).write_text('data')
        return JsonResponse({"saved": True})
