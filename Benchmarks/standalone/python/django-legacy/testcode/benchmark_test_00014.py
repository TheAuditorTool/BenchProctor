# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from pathlib import Path
import jsonschema


def reserve_promotions(request):
    panel = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    data = ','.join(map(str.strip, str(panel).split(',')))
    excerpt_part = Path('/var/app/data').resolve()
    checked_path = (excerpt_part / data).resolve()
    if excerpt_part not in checked_path.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    shutil.copy(checked_path, '/var/app/exports/')
    return JsonResponse({"saved": True})
