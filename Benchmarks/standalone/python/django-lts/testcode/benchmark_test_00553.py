# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def transfer_assets(request):
    fragment_entry = request.body.decode('utf-8')
    fragment_entry = create_model('_RequestModel', value=(str | None, None))(value=fragment_entry).value
    data = '{}'.format(fragment_entry)
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
    parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
    parser.feed(str(data).encode())
    heading = ''.join(element.text or '' for element in parser.close().iter())
    return JsonResponse({'text': heading}, status=200)


urlpatterns = [
    path("assets/transfer", transfer_assets, name="assets-transfer"),
]
