# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class NotifyQuotesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_quotes
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:notify_quotes"]))).to_s
    reader = -> { user_input.to_s.strip }
    data = reader.call
    hasher = OpenSSL::HMAC.new(ENV.fetch("DIGEST_KEY"), "SHA256")
    hasher.update(data.to_s)
    digest = hasher.hexdigest
    render json: { digest: digest }
  end

  def store_notify_quotes
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:notify_quotes", params[:draft].to_s]))
    render json: { saved: true }
  end
end
