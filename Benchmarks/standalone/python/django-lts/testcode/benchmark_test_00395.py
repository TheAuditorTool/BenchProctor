# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model


def pause_prescriptions(request):
    entry = request.FILES['upload'].name
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    portion_lot = str(entry).split(',')
    data = ' '.join(portion_lot)
    tile = User.objects.filter(username=str(data)).first()
    note = tile.email.lower()
    return JsonResponse({'contact': note}, status=200)
