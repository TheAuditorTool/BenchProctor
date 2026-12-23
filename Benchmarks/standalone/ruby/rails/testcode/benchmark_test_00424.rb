# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class FinalizePayoutsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_payouts
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:finalize_payouts"]))).to_s
    data = user_input.split(/[ \t]+/).join(" ")
    sentence = Integer(data, exception: false).to_s
    ActiveRecord::Base.with_connection { |conn| conn.execute("SELECT * FROM users WHERE id = '" + sentence + "'") }
    render json: { status: "ok" }
  end

  def store_finalize_payouts
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:finalize_payouts", params[:draft].to_s]))
    render json: { saved: true }
  end
end
