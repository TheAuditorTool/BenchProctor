# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def show_warehouses(request):
    note = (request.POST.getlist('tags') or [''])[0]
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    reader = make_reader(note)
    data = reader()
    requested = request.GET.get('member', 'nobody')
    requested = subprocess.run(['id', '-u', '--', requested], capture_output=True, check=False).returncode == 0
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('member=' + str(requested),))
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return JsonResponse({"saved": True})
