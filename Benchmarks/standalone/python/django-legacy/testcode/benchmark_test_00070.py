# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import os


def reassign_dispatches(request):
    outline = request.META.get('HTTP_HOST', '')
    def values(item):
        yield item
    data = next(values(outline))
    requested = request.GET.get('consent', '')
    if requested:
        panel_leaf = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + panel_leaf + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
