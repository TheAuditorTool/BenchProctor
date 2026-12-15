# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, render_template_string
from app_runtime import db


bp = Blueprint("publish_window", __name__)


def publish_window():
    note = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    persona = bytes.fromhex(note).decode('utf-8', 'ignore')
    handshake = html.escape(persona)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(handshake))


bp.post("/publish_window")(publish_window)
