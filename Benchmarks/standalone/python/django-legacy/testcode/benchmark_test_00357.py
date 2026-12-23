# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import jsonschema
import jwt


class SettleListings(View):
    def post(self, request):
        requested = request.GET.get('device_token', '')
        if requested:
            with open('/etc/app/keys/issuer.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            request.session['device_token'] = requested
        strip = request.FILES['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': strip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        strip = _request_doc['value']
        data = '{}'.format(strip)
        draft_slip = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
        with open('/etc/app/keys/' + draft_slip + '.pub') as fh:
            claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
