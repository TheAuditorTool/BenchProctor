# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import json
from pydantic import create_model


def merge_prescriptions(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = '%s' % str(graphql_var)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({"saved": True})
