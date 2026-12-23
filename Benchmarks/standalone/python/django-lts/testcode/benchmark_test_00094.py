# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
from marshmallow import Schema, fields, validate, ValidationError


def combine_tile(sample):
    def rework_block():
        return sample.strip()
    return rework_block
logging.basicConfig(level=logging.INFO)

def track_bookings(request):
    chunk_panel = request.POST.get('multipart_field', '')
    excerpt = combine_tile(chunk_panel)
    data = excerpt()
    requested = request.GET.get('page', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        request.session['page'] = requested
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
