# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect
import base64
from marshmallow import Schema, fields


def reconcile_rosters(request):
    sample = request.META.get('HTTP_AUTHORIZATION', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data = base64.b64decode(sample).decode('utf-8', 'ignore')
    return HttpResponseRedirect(str(data))
