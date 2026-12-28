# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import jsonschema
import re
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


logging.basicConfig(level=logging.INFO)

def confirm_rewards(request):
    requested = request.GET.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('theme=' + str(requested),))
    block = request.body.decode('utf-8')
    phrase_field = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(phrase_field)
    block = phrase_field['value']
    data = '%s' % str(block)
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
