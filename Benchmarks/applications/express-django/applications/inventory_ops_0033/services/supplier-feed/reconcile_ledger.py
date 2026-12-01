# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def reconcile_ledger(request, path_param):
    citation = request.path.split('/')[-1]
    kind = 'json' if str(citation).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            backorder = str(citation).strip()
        case _:
            backorder = str(citation)
    yaml.load(backorder, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
