# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import base64
import jwt
from pydantic import create_model


def settle_panel(element):
    def extend_group():
        return element.strip()
    return extend_group

def confirm_packages(request):
    requested = request.GET.get('badge', '')
    if requested:
        subject_batch = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + subject_batch + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['badge'] = requested
    entry = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    slot = settle_panel(entry)
    data = slot()
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


urlpatterns = [
    path("packages/confirm", confirm_packages, name="packages-confirm"),
]
