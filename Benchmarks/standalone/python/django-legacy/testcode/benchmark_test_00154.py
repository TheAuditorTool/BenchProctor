# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class PinLoans(View):
    def post(self, request, path_param):
        path_value = path_param
        reader = make_reader(path_value)
        data = reader()
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return JsonResponse({'archived': changed.rowcount}, status=200)
