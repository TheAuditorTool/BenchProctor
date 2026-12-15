# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
import re
import jsonschema


def reconcile_campaigns(request):
    user_id = request.GET.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(user_id), re.DOTALL).group(1)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
