# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
from marshmallow import Schema, fields, validate, ValidationError


def collect_extent(memo):
    def condense_extent():
        return memo.strip()
    return condense_extent
logging.basicConfig(level=logging.INFO)

def reconcile_installments(request):
    draft_column = request.POST.get('multipart_field', '')
    sheet = collect_extent(draft_column)
    data = sheet()
    requested = request.GET.get('page', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        request.session['page'] = requested
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
