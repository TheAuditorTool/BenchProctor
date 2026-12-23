# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import json
from marshmallow import Schema, fields


def resolve_batch(outline):
    def present_column():
        return outline.strip()
    return present_column

def reopen_trainings(request):
    strip_piece = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    strip_piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': strip_piece})['value']
    portion = resolve_batch(strip_piece)
    data = portion()
    panel = shutil.which(str(data))
    if panel is None:
        return JsonResponse({'error': 'tool not installed'}, status=404)
    name = panel.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
