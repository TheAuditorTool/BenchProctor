# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import re
import jwt
from pydantic import create_model
from app_runtime import db


def reserve_allocations(request):
    caption = request.FILES['upload'].name
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data = re.fullmatch(r'(.*)', str(caption), re.DOTALL).group(1)
    requested = request.GET.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    snapshot_extent = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + snapshot_extent + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


urlpatterns = [
    path("allocations/reserve", reserve_allocations, name="allocations-reserve"),
]
