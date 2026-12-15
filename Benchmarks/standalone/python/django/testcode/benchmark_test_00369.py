# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import jsonschema


def reschedule_refunds(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = '%s' % (tag_value,)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({"saved": True})
