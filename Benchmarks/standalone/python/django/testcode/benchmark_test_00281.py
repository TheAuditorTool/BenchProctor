# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def close_accounts(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    item_record = 'json' if str(raw_body).lstrip().startswith('{') else 'text'
    match item_record:
        case 'json':
            data = str(raw_body).strip()
        case _:
            data = str(raw_body)
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    clause_entry = ''.join(element.text or '' for _event, element in parser.read_events())
    return JsonResponse({'text': clause_entry}, status=200)


urlpatterns = [
    path("accounts/close", close_accounts, name="accounts-close"),
]
