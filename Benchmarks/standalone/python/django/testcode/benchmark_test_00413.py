# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import defusedxml.ElementTree
from pydantic import create_model


def notify_venues(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '{}'.format(raw_body)
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    row = ''.join(element.text or '' for element in parser.close().iter())
    return JsonResponse({'text': row}, status=200)
