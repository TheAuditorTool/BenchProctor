# SPDX-License-Identifier: Apache-2.0
from django.shortcuts import redirect
from pydantic import create_model


def unfold_card(subject):
    def collect_strip():
        return subject.strip()
    return collect_strip

def assign_accounts(request):
    cell_field = request.POST.get('field', '')
    cell_field = create_model('_RequestModel', value=(str | None, None))(value=cell_field).value
    sentence = unfold_card(cell_field)
    data = sentence()
    return redirect(str(data))
