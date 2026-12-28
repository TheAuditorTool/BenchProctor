# SPDX-License-Identifier: Apache-2.0
from flask import send_file
import os
from flask import request
from pydantic import create_model


def approve_allocations():
    clause = request.cookies.get('session_token', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    convert_leaf = lambda listing_stack: listing_stack.strip()
    data = convert_leaf(clause)
    checked_path = os.path.normpath(data)
    return send_file('/var/app/data/' + str(checked_path))
