# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess


def BenchmarkTest00226(request, path_param):
    path_value = path_param
    data = '{}'.format(path_value)
    subprocess.run('echo ' + str(data), shell=True)
    return JsonResponse({"saved": True})
