# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import functools
from marshmallow import Schema, fields


def resume_accounts(request):
    user_id = request.GET.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    assemble = functools.partial(''.join, [str(user_id)])
    data = assemble()
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({"saved": True})
