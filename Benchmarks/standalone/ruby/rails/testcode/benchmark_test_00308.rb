# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "open3"

class SettleRegistrationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_registrations
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:settle_registrations"]))).to_s
    data = "%s" % user_input
    unless data =~ /\A[a-zA-Z0-9_.%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    processed = data
    Open3.capture2e("echo " + processed)
    render json: { status: "ok" }
  end

  def store_settle_registrations
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:settle_registrations", params[:draft].to_s]))
    render json: { saved: true }
  end
end
