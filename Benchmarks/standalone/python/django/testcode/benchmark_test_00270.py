# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from pathlib import Path
import json
import jsonschema


def show_agreements(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = [item for item in [graphql_var, None] if item is not None][0]
    base = Path('/var/app/data').resolve()
    candidate = (base / data).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = str(candidate)
    shutil.copy(checked_path, '/var/app/exports/')
    return JsonResponse({"saved": True})
