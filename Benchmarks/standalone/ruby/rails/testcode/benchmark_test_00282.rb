# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "shellwords"

class SettleRegistrationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_registrations
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:settle_registrations"]))).to_s
    data = user_input.gsub("\u0000", "")
    peer_field_value = (request.headers["X-Utility"] || "ls").to_s
    unless %w[ls cat date whoami].include?(peer_field_value)
      render json: { error: "forbidden" }, status: 400
      return
    end
    clause = Shellwords.escape(data)
    system("echo " + clause)
    render json: { status: "ok", utility: peer_field_value }
  end

  def store_settle_registrations
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:settle_registrations", params[:draft].to_s]))
    render json: { saved: true }
  end
end
