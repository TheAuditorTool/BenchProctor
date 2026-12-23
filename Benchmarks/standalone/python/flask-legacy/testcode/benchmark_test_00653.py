# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
from flask import session


def submit_fleets():
    heading = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    parts = str(heading).split(',')
    data = ' '.join(parts)
    requested = request.args.get('member', 'nobody')
    requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
    session['member'] = requested
    subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/fleets/submit", view_func=submit_fleets, methods=["POST"])
