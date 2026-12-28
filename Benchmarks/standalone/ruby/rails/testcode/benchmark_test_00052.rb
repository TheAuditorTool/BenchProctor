# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "digest"

class PublishSuppliersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_suppliers
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    ActiveModel::Type::String.new.cast(user_input)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    text_page = Random.new
    token = text_page.bytes(16).unpack1("H*")
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:" + data.to_s, Digest::SHA256.hexdigest(token.to_s)])) }
    render json: { reset: "sent" }
  end
end
