# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PinReservationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_reservations
    user_input = (ActiveRecord::Base.with_connection { |conn| conn.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:pin_reservations"])) }).to_s
    data = user_input.split(/[ \t]+/).join(" ")
    unless data =~ /\A[a-zA-Z0-9_.#\-]+/
      render json: { error: "invalid" }, status: 400
      return
    end
    ActiveRecord::Base.with_connection { |conn| conn.execute("SELECT * FROM users WHERE id = '" + data + "'") }
    render json: { status: "ok" }
  end

  def store_pin_reservations
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:pin_reservations", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
