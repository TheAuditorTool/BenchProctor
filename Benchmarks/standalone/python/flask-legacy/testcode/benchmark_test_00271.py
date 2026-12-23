# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import request


def activate_plans():
    passage = request.headers.get('User-Agent', '')
    passage = bleach.clean(passage)
    return '<div>' + str(passage) + '</div>'
