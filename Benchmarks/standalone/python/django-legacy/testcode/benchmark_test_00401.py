# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def detail_loans(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    reader = make_reader(upload_text)
    data = reader()
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
