# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import sys
from marshmallow import Schema, fields


def reconcile_collections(request):
    requested = request.GET.get('zoom', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
    listing = request.FILES['upload'].read().decode('utf-8', 'ignore')
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    summary_tile = {'value': '', 'mode': 'plain'} | {'value': listing}
    data = summary_tile['value']
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return JsonResponse({"saved": True, "zoom": requested})
