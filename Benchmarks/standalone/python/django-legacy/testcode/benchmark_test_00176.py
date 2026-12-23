# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import jsonschema
import jwt


def restate_item(sample):
    def regroup_field():
        return sample.strip()
    return regroup_field

def reconcile_segments(request):
    outline_strip = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': outline_strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline_strip = _request_doc['value']
    paragraph = restate_item(outline_strip)
    data = paragraph()
    requested = request.GET.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JsonResponse({'error': 'invalid invite'}, status=403)
    if not isinstance(invite, dict) or invite.get('iss') != 'https://issuer.internal' or invite.get('aud') != 'orders-api':
        return JsonResponse({'error': 'invalid invite'}, status=403)
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)


urlpatterns = [
    path("segments/reconcile", reconcile_segments, name="segments-reconcile"),
]
