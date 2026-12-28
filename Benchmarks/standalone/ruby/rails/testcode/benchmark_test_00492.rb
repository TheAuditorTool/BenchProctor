# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "securerandom"
require "digest"

class PrioritizeInspectionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_inspections
    user_input = request.query_parameters[:q].to_s
    passage = { payload: user_input.to_s }
    data = passage.fetch(:payload)
    token = SecureRandom.urlsafe_base64(16)
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:" + data.to_s, Digest::SHA256.hexdigest(token.to_s)])) }
    render json: { reset: "sent" }
  end
end
