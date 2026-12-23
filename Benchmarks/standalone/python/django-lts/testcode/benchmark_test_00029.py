# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import base64
import jwt
from pydantic import create_model


def lay_lot(entry):
    def unfold_record():
        return entry.strip()
    return unfold_record

class ActivateCarriers(View):
    def post(self, request):
        requested = request.GET.get('badge', '')
        if requested:
            chunk_tile = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + chunk_tile + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            request.session['badge'] = requested
        quote = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
        slot = lay_lot(quote)
        data = slot()
        claims = jwt.decode(str(data), options={'verify_signature': False})
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
