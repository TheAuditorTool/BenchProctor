# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import jsonschema
import jwt


def lay_slip(excerpt):
    def rework_group():
        return excerpt.strip()
    return rework_group

def rank_ratings(request):
    excerpt_record = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': excerpt_record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt_record = _request_doc['value']
    sample = lay_slip(excerpt_record)
    data = sample()
    requested = request.GET.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)
