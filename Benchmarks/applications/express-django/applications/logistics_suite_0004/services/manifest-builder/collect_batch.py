# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def collect_batch(request):
    excerpt = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    reader = make_reader(excerpt)
    consignment = reader()
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(consignment) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
