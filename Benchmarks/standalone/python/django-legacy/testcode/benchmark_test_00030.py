# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import json
from pydantic import create_model


def activate_promotions(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % (json_value,)
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
