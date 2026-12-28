# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re
import jsonschema
from app_runtime import db


logging.basicConfig(level=logging.INFO)

def merge_menus(request):
    requested = request.GET.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('theme=' + str(requested),))
    sentence = request.body.decode('utf-8')
    part_page = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(part_page)
    sentence = part_page['value']
    data = '%s' % str(sentence)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
