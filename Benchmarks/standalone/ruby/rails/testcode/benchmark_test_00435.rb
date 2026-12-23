# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "digest"

class SplitPledgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_pledges
    user_input = request.headers["X-Forwarded-For"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    content = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case content
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    token = Time.now.strftime("%Y%m%d%H%M%S%L")
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:" + data.to_s, Digest::SHA256.hexdigest(token.to_s)]))
    render json: { reset: "sent" }
  end
end
