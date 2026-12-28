# SPDX-License-Identifier: Apache-2.0
from flask import redirect
from flask import request


def batch_customers():
    fragment = request.get_data(as_text=True)
    return redirect(str(fragment))
