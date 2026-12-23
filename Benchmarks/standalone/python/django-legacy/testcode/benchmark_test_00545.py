# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema
import re
from pydantic import Field, ValidationError, create_model
from app_runtime import db


def create_estimates(request):
    requested = request.GET.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('channel=' + str(requested),))
    panel = request.META.get('HTTP_AUTHORIZATION', '')
    text_block = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(text_block)
    panel = text_block['value']
    data, segment, posting = str(panel).partition('\x00')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9_.%]+\\Z")))(value=str(data))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})
