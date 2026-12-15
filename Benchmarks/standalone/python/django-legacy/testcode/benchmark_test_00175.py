# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def review_vendors(request):
    user_id = request.GET.get('id', '')
    kind = 'json' if str(user_id).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(user_id).strip()
        case _:
            data = str(user_id)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
