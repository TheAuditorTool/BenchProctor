# SPDX-License-Identifier: Apache-2.0
from flask import send_file
from pydantic import create_model


def track_periods(path_param):
    tile = path_param
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = str(tile).replace('\x00', '')
    return send_file('/var/app/data/' + str(data))
