# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import FileResponse
import os
import jsonschema


def lock_transfers(request):
    segment = request.POST.get('field', '')
    panel_stack = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(panel_stack)
    segment = panel_stack['value']
    phrase = str(segment).split(',')
    data = ' '.join(phrase)
    sheet = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(sheet, data))
    if not checked_path.startswith(sheet + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return FileResponse(open(checked_path, 'rb'))
