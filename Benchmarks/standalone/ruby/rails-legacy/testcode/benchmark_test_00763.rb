# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SettleRefundsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_refunds
    user_input = request.headers["X-Forwarded-Host"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input ? user_input : ''
    peer_field_value = request.headers["X-Heading"].to_s
    unless peer_field_value.empty?
      render inline: "<h2><%= heading %></h2>", locals: { heading: peer_field_value }
      return
    end
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    render inline: "<p><%= raw comment %></p>", locals: { comment: data }
  end
end
