# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import os
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def batch_itineraries(request):
    xml_value = request.body.decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    reader = make_reader(xml_value)
    data = reader()
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
