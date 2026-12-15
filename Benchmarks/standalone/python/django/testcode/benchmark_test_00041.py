# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


logging.basicConfig(level=logging.INFO)

def reconcile_budgets(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = str(path_value)[:1048576]
    page = request.GET.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True, "page": page})
