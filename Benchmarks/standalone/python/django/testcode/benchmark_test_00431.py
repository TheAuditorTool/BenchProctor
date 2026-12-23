# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import functools
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def show_memberships(request):
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
    entry = request.body.decode('utf-8')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    fragment_lot = functools.partial(''.join, [str(entry)])
    data = fragment_lot()
    parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
    parser.feed(str(data).encode())
    extent = ''.join(element.text or '' for element in parser.close().iter())
    return JsonResponse({'text': extent}, status=200)
