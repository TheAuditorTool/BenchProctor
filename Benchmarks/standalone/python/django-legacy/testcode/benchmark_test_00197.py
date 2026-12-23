# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jwt
import os


def finalize_programs(request):
    paragraph = request.META.get('HTTP_HOST', '')
    def values(item):
        yield item
    data = next(values(paragraph))
    requested = request.GET.get('consent', '')
    if requested:
        part_tile = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + part_tile + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


urlpatterns = [
    path("programs/finalize", finalize_programs, name="programs-finalize"),
]
