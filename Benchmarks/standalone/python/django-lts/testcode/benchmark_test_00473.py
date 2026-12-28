# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields, validate, ValidationError


def assemble_group(sentence):
    def gather_column():
        return sentence.strip()
    return gather_column

def list_rentals(request):
    clause_stack = json.loads(request.body or b'{}').get('payload', '')
    clause_stack = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause_stack})['value']
    posting = assemble_group(clause_stack)
    data = posting()
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})
