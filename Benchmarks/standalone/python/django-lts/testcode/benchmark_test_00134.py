# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json
import jwt
from pydantic import create_model


def resume_rentals(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    options = {'value': '', 'mode': 'plain'} | {'value': graphql_var}
    data = options['value']
    kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
