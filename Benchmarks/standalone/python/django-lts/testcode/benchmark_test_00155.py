# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import defusedxml.ElementTree
from pydantic import create_model


def transfer_suppliers(request):
    posting = request.body.decode('utf-8')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = base64.b64decode(posting).decode('utf-8', 'ignore')
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    note_slip = ''.join(element.text or '' for element in parser.close().iter())
    return JsonResponse({'text': note_slip}, status=200)
