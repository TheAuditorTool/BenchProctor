# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
import jsonschema


def tally_credits(request):
    outline = request.META.get('HTTP_AUTHORIZATION', '')
    notice_tile = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(notice_tile)
    outline = notice_tile['value']
    if outline:
        data = outline
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})
