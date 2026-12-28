# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import sys
from marshmallow import Schema, fields


class ListListings(View):
    def post(self, request):
        requested = request.GET.get('zoom', '')
        if requested:
            try:
                requested = float(requested)
            except (TypeError, ValueError):
                return JsonResponse({'error': 'invalid number'}, status=400)
        listing = request.FILES['upload'].read().decode('utf-8', 'ignore')
        listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
        fragment_stack = {'value': '', 'mode': 'plain'} | {'value': listing}
        data = fragment_stack['value']
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return JsonResponse({"saved": True, "zoom": requested})
