# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from django.http import FileResponse
import functools
from marshmallow import Schema, fields


class ActivateTeams(View):
    def post(self, request):
        phrase = request.POST.get('field', '')
        phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
        passage_line = functools.partial(''.join, [str(phrase)])
        data = passage_line()
        requested = request.GET.get('duplicate_of', '')
        if requested:
            posting = request.session.get('owned_records') or []
            segment = str(requested).strip()
            if not segment.isdigit() or int(segment) >= len(posting):
                return JsonResponse({'error': 'forbidden'}, status=403)
            requested = str(posting[int(segment)])
            request.session['duplicate_of'] = requested
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return JsonResponse({'error': 'not found'}, status=404)
        return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
